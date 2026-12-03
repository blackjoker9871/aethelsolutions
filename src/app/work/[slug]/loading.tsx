import React from "react";

export default function CaseStudyLoading() {
  return (
    <div className="min-h-screen bg-[#eef0f2] text-[#1a1a1a] py-16 sm:py-24 px-6 sm:px-10 lg:px-14">
      <div className="max-w-7xl mx-auto space-y-12 animate-pulse">
        <div className="h-4 w-40 bg-black/[0.08] rounded" />
        <div className="space-y-4">
          <div className="h-14 w-2/3 bg-black/[0.08] rounded" />
          <div className="h-6 w-1/2 bg-black/[0.05] rounded" />
        </div>
        <div className="aspect-[16/9] w-full rounded-[26px] bg-[#e5e8ea]" />
      </div>
    </div>
  );
}
