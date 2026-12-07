import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/server/adminAuth";
import { getProjectIntakeRepository } from "@/lib/server/repository";
import { SubmissionStatus } from "@/lib/server/types";

export const runtime = "nodejs";

const ALLOWED_STATUSES = new Set<SubmissionStatus>([
  "RECEIVED",
  "REVIEWING",
  "CONTACTED",
  "PROPOSAL",
  "IN_PROGRESS",
  "COMPLETED",
  "ARCHIVED",
]);

function unauthorized() {
  return NextResponse.json(
    { success: false, message: "Unauthorized admin session." },
    { status: 401 }
  );
}

export async function GET(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return unauthorized();
  }

  const repository = getProjectIntakeRepository();
  const all = await repository.listSubmissions();

  const statusFilter = req.nextUrl.searchParams.get("status")?.toUpperCase();
  const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";

  const filtered = all.filter((item) => {
    if (statusFilter && statusFilter !== "ALL" && item.status !== statusFilter) {
      return false;
    }
    if (!q) return true;
    return (
      item.project_reference.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.company.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.industry.toLowerCase().includes(q) ||
      item.problem.toLowerCase().includes(q) ||
      item.system_types.some((m) => m.toLowerCase().includes(q))
    );
  });

  return NextResponse.json(
    {
      success: true,
      enquiries: filtered,
      totalCount: all.length,
    },
    { status: 200 }
  );
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return unauthorized();
  }

  let body: { projectReference?: unknown; status?: unknown };
  try {
    body = (await req.json()) as { projectReference?: unknown; status?: unknown };
  } catch {
    return NextResponse.json(
      { success: false, message: "Malformed JSON payload." },
      { status: 400 }
    );
  }

  const ref = typeof body.projectReference === "string" ? body.projectReference.trim() : "";
  const nextStatus =
    typeof body.status === "string" ? (body.status.trim().toUpperCase() as SubmissionStatus) : null;

  if (!ref || !nextStatus || !ALLOWED_STATUSES.has(nextStatus)) {
    return NextResponse.json(
      { success: false, message: "Valid projectReference and status are required." },
      { status: 400 }
    );
  }

  const repository = getProjectIntakeRepository();
  const updated = await repository.updateSubmissionStatus(ref, nextStatus);
  if (!updated) {
    return NextResponse.json(
      { success: false, message: `Enquiry ${ref} not found.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, projectReference: ref, status: nextStatus });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return unauthorized();
  }

  let ref = req.nextUrl.searchParams.get("ref")?.trim() || "";
  if (!ref) {
    try {
      const body = (await req.json()) as { projectReference?: unknown };
      ref = typeof body.projectReference === "string" ? body.projectReference.trim() : "";
    } catch {
      ref = "";
    }
  }

  if (!ref) {
    return NextResponse.json(
      { success: false, message: "projectReference is required." },
      { status: 400 }
    );
  }

  const repository = getProjectIntakeRepository();
  const deleted = await repository.deleteSubmission(ref);
  if (!deleted) {
    return NextResponse.json(
      { success: false, message: `Enquiry ${ref} not found.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, projectReference: ref });
}
