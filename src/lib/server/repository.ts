import fs from "fs/promises";
import os from "os";
import path from "path";
import { ProjectIntakeRecord, SubmissionStatus } from "./types";
import { serverLogger } from "./logger";

export interface IProjectIntakeRepository {
  createSubmission(record: ProjectIntakeRecord): Promise<ProjectIntakeRecord>;
  listSubmissions(): Promise<ProjectIntakeRecord[]>;
  getSubmissionByReference(reference: string): Promise<ProjectIntakeRecord | null>;
  updateSubmissionStatus(reference: string, status: SubmissionStatus): Promise<boolean>;
  deleteSubmission(reference: string): Promise<boolean>;
}

/**
 * File-backed repository storing records in `data/enquiries.json` locally
 * (with automatic fallback to `os.tmpdir()` when running on a read-only filesystem).
 */
class FileProjectIntakeRepository implements IProjectIntakeRepository {
  private records = new Map<string, ProjectIntakeRecord>();
  private initialized = false;
  private storageFile: string | null = null;

  private async resolveStoragePath(): Promise<string> {
    if (this.storageFile) return this.storageFile;

    const projectDataDir = path.join(process.cwd(), "data");
    const projectFile = path.join(projectDataDir, "enquiries.json");
    try {
      await fs.mkdir(projectDataDir, { recursive: true });
      await fs.access(projectDataDir, fs.constants.W_OK);
      this.storageFile = projectFile;
      return projectFile;
    } catch {
      const tmpFile = path.join(os.tmpdir(), "aethel-enquiries.json");
      this.storageFile = tmpFile;
      return tmpFile;
    }
  }

  private async ensureLoaded(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;

    try {
      const filePath = await this.resolveStoragePath();
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item && typeof item.project_reference === "string") {
            this.records.set(item.project_reference, item as ProjectIntakeRecord);
          }
        }
      }
    } catch {
      // First run with no existing file yet
    }
  }

  private async persist(): Promise<void> {
    try {
      const filePath = await this.resolveStoragePath();
      const sorted = Array.from(this.records.values()).sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      await fs.writeFile(filePath, JSON.stringify(sorted, null, 2), "utf8");
    } catch (error) {
      serverLogger.warn("FILE_REPO_WRITE_WARN", "Could not flush enquiries JSON file", {
        error: error instanceof Error ? error.message : "Unknown",
      });
    }
  }

  async createSubmission(record: ProjectIntakeRecord): Promise<ProjectIntakeRecord> {
    await this.ensureLoaded();
    const copy = { ...record };
    this.records.set(copy.project_reference, copy);
    await this.persist();
    serverLogger.info("DB_CREATE", `Stored submission ${copy.project_reference}`, {
      projectReference: copy.project_reference,
      company: copy.company,
    });
    return copy;
  }

  async listSubmissions(): Promise<ProjectIntakeRecord[]> {
    await this.ensureLoaded();
    return Array.from(this.records.values())
      .map((item) => ({ ...item }))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  async getSubmissionByReference(reference: string): Promise<ProjectIntakeRecord | null> {
    await this.ensureLoaded();
    const found = this.records.get(reference);
    return found ? { ...found } : null;
  }

  async updateSubmissionStatus(reference: string, status: SubmissionStatus): Promise<boolean> {
    await this.ensureLoaded();
    const existing = this.records.get(reference);
    if (!existing) return false;
    existing.status = status;
    existing.updated_at = new Date().toISOString();
    await this.persist();
    return true;
  }

  async deleteSubmission(reference: string): Promise<boolean> {
    await this.ensureLoaded();
    const deleted = this.records.delete(reference);
    if (!deleted) return false;
    await this.persist();
    return true;
  }
}

/**
 * Supabase PostgREST repository activated when SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY exist.
 */
class SupabaseRestProjectIntakeRepository implements IProjectIntakeRepository {
  private baseUrl: string;
  private serviceKey: string;
  private table = "project_intakes";

  constructor(supabaseUrl: string, serviceKey: string) {
    this.baseUrl = supabaseUrl.replace(/\/+$/, "");
    this.serviceKey = serviceKey;
  }

  private headers(prefer?: string): Record<string, string> {
    const h: Record<string, string> = {
      apikey: this.serviceKey,
      Authorization: `Bearer ${this.serviceKey}`,
      "Content-Type": "application/json",
    };
    if (prefer) h.Prefer = prefer;
    return h;
  }

  async createSubmission(record: ProjectIntakeRecord): Promise<ProjectIntakeRecord> {
    const res = await fetch(`${this.baseUrl}/rest/v1/${this.table}`, {
      method: "POST",
      headers: this.headers("return=representation"),
      body: JSON.stringify(record),
    });
    if (!res.ok) {
      const text = await res.text();
      serverLogger.error("SUPABASE_CREATE_ERROR", `Failed to insert ${record.project_reference}`, text);
      throw new Error("DATABASE_PERSISTENCE_FAILED");
    }
    const rows = (await res.json()) as ProjectIntakeRecord[];
    return rows[0] || record;
  }

  async listSubmissions(): Promise<ProjectIntakeRecord[]> {
    const res = await fetch(
      `${this.baseUrl}/rest/v1/${this.table}?select=*&order=created_at.desc`,
      { headers: this.headers(), cache: "no-store" }
    );
    if (!res.ok) {
      throw new Error("DATABASE_READ_FAILED");
    }
    return (await res.json()) as ProjectIntakeRecord[];
  }

  async getSubmissionByReference(reference: string): Promise<ProjectIntakeRecord | null> {
    const res = await fetch(
      `${this.baseUrl}/rest/v1/${this.table}?project_reference=eq.${encodeURIComponent(reference)}&limit=1`,
      { headers: this.headers(), cache: "no-store" }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as ProjectIntakeRecord[];
    return rows[0] || null;
  }

  async updateSubmissionStatus(reference: string, status: SubmissionStatus): Promise<boolean> {
    const res = await fetch(
      `${this.baseUrl}/rest/v1/${this.table}?project_reference=eq.${encodeURIComponent(reference)}`,
      {
        method: "PATCH",
        headers: this.headers("return=representation"),
        body: JSON.stringify({ status, updated_at: new Date().toISOString() }),
      }
    );
    if (!res.ok) return false;
    const rows = (await res.json()) as ProjectIntakeRecord[];
    return rows.length > 0;
  }

  async deleteSubmission(reference: string): Promise<boolean> {
    const res = await fetch(
      `${this.baseUrl}/rest/v1/${this.table}?project_reference=eq.${encodeURIComponent(reference)}`,
      {
        method: "DELETE",
        headers: this.headers("return=representation"),
      }
    );
    if (!res.ok) return false;
    const rows = (await res.json()) as ProjectIntakeRecord[];
    return rows.length > 0;
  }
}

let repositoryInstance: IProjectIntakeRepository | null = null;

export function getProjectIntakeRepository(): IProjectIntakeRepository {
  if (repositoryInstance) return repositoryInstance;

  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && supabaseKey) {
    repositoryInstance = new SupabaseRestProjectIntakeRepository(supabaseUrl, supabaseKey);
  } else {
    repositoryInstance = new FileProjectIntakeRepository();
  }

  return repositoryInstance;
}
