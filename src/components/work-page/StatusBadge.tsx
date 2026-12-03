import React from "react";
import { PROJECT_STATUS_META, ProjectStatus } from "@/data/projects";

interface StatusBadgeProps {
  status: ProjectStatus;
  theme?: "light" | "dark";
}

const LIGHT_STYLES: Record<ProjectStatus, string> = {
  delivered: "bg-[#1a1a1a] text-white border-[#1a1a1a]",
  "in-progress": "bg-white text-[#1a1a1a] border-black/[0.12]",
  concept: "bg-[#e5e8ea] text-neutral-700 border-black/[0.08]",
  planned: "bg-white/80 text-neutral-600 border-black/[0.08]",
  proposal: "bg-[#e5e8ea]/80 text-neutral-700 border-black/[0.1]",
};

const DARK_STYLES: Record<ProjectStatus, string> = {
  delivered: "bg-white text-[#1a1a1a] border-white",
  "in-progress": "bg-white/10 text-amber-200 border-amber-300/30",
  concept: "bg-white/10 text-white/85 border-white/20",
  planned: "bg-white/5 text-white/75 border-white/15",
  proposal: "bg-white/10 text-white/85 border-white/20",
};

export function StatusBadge({ status, theme = "light" }: StatusBadgeProps) {
  const meta = PROJECT_STATUS_META[status];
  const styleClass =
    theme === "dark" ? DARK_STYLES[status] : LIGHT_STYLES[status];

  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-mono font-medium uppercase tracking-[0.12em] whitespace-nowrap ${styleClass}`}
    >
      <span
        aria-hidden="true"
        className={`w-1.5 h-1.5 rounded-full ${
          status === "delivered"
            ? theme === "dark"
              ? "bg-[#1a1a1a]"
              : "bg-emerald-400"
            : status === "in-progress"
              ? theme === "dark"
                ? "bg-amber-300"
                : "bg-amber-500"
              : theme === "dark"
                ? "bg-white/60"
                : "bg-neutral-400"
        }`}
      />
      <span>{meta.label}</span>
    </span>
  );
}
