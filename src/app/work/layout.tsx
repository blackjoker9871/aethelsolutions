import React from "react";

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#eef0f2] text-[#1a1a1a]">
      {children}
    </div>
  );
}
