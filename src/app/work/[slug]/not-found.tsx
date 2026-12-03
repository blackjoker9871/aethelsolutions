import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CaseStudyNotFound() {
  return (
    <main className="min-h-[75vh] bg-[#eef0f2] text-[#1a1a1a] flex items-center justify-center px-6 py-24">
      <div className="max-w-lg w-full bg-white rounded-[24px] border border-black/[0.08] p-8 sm:p-10 space-y-5 shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
        <div className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold">
          // AETHEL / WORK / 404
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Case study not found.
        </h1>
        <p className="text-sm text-neutral-600 leading-relaxed">
          This project entry may have been archived, unpublished, or moved. Browse
          all published case studies and engineering records in our Work journal.
        </p>
        <div className="pt-2">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1a1a1a] hover:bg-[#282828] text-white text-xs font-mono uppercase tracking-[0.14em] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO WORK INDEX</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
