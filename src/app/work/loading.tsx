import React from "react";

export default function WorkLoading() {
  return (
    <div className="min-h-screen bg-[#eef0f2] text-[#1a1a1a]">
      <div className="w-full bg-[#eef0f2] border-b border-black/[0.08] py-20 sm:py-28 px-6 sm:px-10 lg:px-14">
        <div className="max-w-7xl mx-auto space-y-6 animate-pulse">
          <div className="h-3 w-48 bg-black/[0.08] rounded" />
          <div className="h-14 w-3/4 bg-black/[0.08] rounded" />
          <div className="h-6 w-1/2 bg-black/[0.05] rounded" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-16 space-y-12 animate-pulse">
        <div className="aspect-[16/10] w-full rounded-[26px] bg-[#e5e8ea]" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-64 rounded-[24px] bg-white border border-black/[0.06]" />
          <div className="h-64 rounded-[24px] bg-white border border-black/[0.06]" />
          <div className="h-64 rounded-[24px] bg-white border border-black/[0.06]" />
        </div>
      </div>
    </div>
  );
}
