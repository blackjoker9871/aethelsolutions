"use client";

import React from "react";
import Link from "next/link";

export default function WorkError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-[70vh] bg-[#eef0f2] text-[#1a1a1a] flex items-center justify-center px-6 py-24">
      <div className="max-w-lg w-full bg-white rounded-[24px] border border-black/[0.08] p-8 sm:p-10 space-y-5 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
        <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500">
          // WORK JOURNAL / RECOVERY
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Unable to load the project archive right now.
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          An unexpected rendering error occurred. You can retry loading this
          view or return to the homepage.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-xl bg-[#1a1a1a] hover:bg-[#282828] text-white text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer"
          >
            RETRY VIEW
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl border border-black/[0.12] hover:border-[#1a1a1a] text-xs font-mono uppercase tracking-[0.14em] transition-colors"
          >
            RETURN HOME
          </Link>
        </div>
      </div>
    </main>
  );
}
