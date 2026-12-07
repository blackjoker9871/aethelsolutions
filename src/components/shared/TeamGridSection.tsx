import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export interface TeamMember {
  number: string;
  initials: string;
  name: string;
  role: string;
  image?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    number: "01",
    initials: "AN",
    name: "Annie",
    role: "Founder",
    image: "/images/team/annie.jpg",
  },
  {
    number: "02",
    initials: "RE",
    name: "Reshanth",
    role: "Cofounder",
    image: "/images/team/reshanth.jpg",
  },
  {
    number: "03",
    initials: "KA",
    name: "Kamalesh",
    role: "CEO",
    image: "/images/team/kamalesh.jpg",
  },
  {
    number: "04",
    initials: "SU",
    name: "Sudharsan",
    role: "Marketing Manager",
    image: "/images/team/sudharsan.jpg",
  },
  {
    number: "05",
    initials: "MS",
    name: "Maria Shiju",
    role: "Media Production Manager",
    image: "/images/team/maria-shiju.jpg",
  },
  {
    number: "06",
    initials: "AT",
    name: "Athish",
    role: "Full Stack",
    image: "/images/team/athish-v2.jpg",
  },
  {
    number: "07",
    initials: "VI",
    name: "Vishanth",
    role: "ML Engineer",
    image: "/images/team/vishanth.jpg",
  },
];

interface TeamGridSectionProps {
  id?: string;
  eyebrow?: string;
  withReveal?: boolean;
  borderVariant?: "top" | "both";
  variant?: "grid" | "group";
}

const GROUP_STANDING_ORDER: TeamMember[] = [
  { number: "01", initials: "MS", name: "Maria Shiju", role: "Media Production Manager" },
  { number: "02", initials: "RE", name: "Reshanth", role: "Cofounder" },
  { number: "03", initials: "SU", name: "Sudharsan", role: "Marketing Manager" },
  { number: "04", initials: "AN", name: "Annie", role: "Founder" },
  { number: "05", initials: "AT", name: "Athish", role: "Full Stack" },
  { number: "06", initials: "KA", name: "Kamalesh", role: "CEO" },
  { number: "07", initials: "VI", name: "Vishanth", role: "ML Engineer" },
];

/**
 * Shared monochrome leadership & engineering showcase used on the Home and About pages.
 */
export function TeamGridSection({
  id = "leadership-team",
  eyebrow = "// LEADERSHIP & ENGINEERING",
  withReveal = false,
  borderVariant = "both",
  variant = "grid",
}: TeamGridSectionProps) {
  const revealProps = withReveal ? { "data-reveal": "" } : {};
  const borderClass =
    borderVariant === "top"
      ? "border-t border-black/[0.06]"
      : "border-y border-black/[0.06]";

  return (
    <section
      id={id}
      className={`w-full bg-white text-[#1a1a1a] py-20 sm:py-24 scroll-mt-16 sm:scroll-mt-20 ${borderClass}`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
        <div {...revealProps} className="mb-12 sm:mb-14">
          <p className="text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-neutral-500 font-semibold mb-2.5">
            {eyebrow}
          </p>
          <h2 className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold tracking-[-0.035em] leading-[1.04]">
            <span className="text-neutral-400 font-semibold">Small team. </span>
            <span className="text-[#1a1a1a]">Full ownership.</span>
          </h2>
        </div>

        {variant === "group" ? (
          <div {...revealProps} className="space-y-5">
            {/* Editorial Studio Group Photograph */}
            <div className="group relative aspect-[16/9] w-full rounded-[28px] overflow-hidden bg-[#eef0f2] border border-black/[0.08] shadow-[0_18px_40px_rgba(0,0,0,0.06)]">
              <Image
                src="/images/team/team-group-v2.jpg"
                alt="Aethel leadership and engineering team — Maria Shiju, Reshanth, Sudharsan, Annie, Athish, Kamalesh, and Vishanth"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-top grayscale contrast-[1.06] brightness-[1.01] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/[0.08] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-xs border border-black/[0.06] text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-600 transition-colors duration-300 group-hover:bg-[#1a1a1a] group-hover:text-white group-hover:border-[#1a1a1a]">
                07 Core Team · Left → Right
              </span>
            </div>

            {/* Compact Standing-Order Roster + Collaborate CTA (4x2 symmetry) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
              {GROUP_STANDING_ORDER.map((member) => (
                <div
                  key={member.number}
                  className="group rounded-[20px] bg-[#f8f9fa] hover:bg-white border border-black/[0.08] hover:border-black/20 px-4 py-3.5 flex items-center justify-between gap-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.06)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10.5px] font-mono text-neutral-400 font-medium">
                        {member.number}
                      </span>
                      <h3 className="text-[16px] font-bold tracking-tight text-[#1a1a1a] truncate">
                        {member.name}
                      </h3>
                    </div>
                    <p className="mt-1 text-[10.5px] font-mono uppercase tracking-[0.12em] text-neutral-500 font-semibold truncate">
                      {member.role}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shrink-0"
                  />
                </div>
              ))}

              <Link
                href="/contact"
                className="group rounded-[20px] bg-[#141414] hover:bg-black text-white border border-black/[0.08] px-4 py-3.5 flex items-center justify-between gap-3 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
              >
                <div>
                  <h3 className="text-[16px] font-bold tracking-tight text-white">
                    Build with us.
                  </h3>
                  <p className="mt-1 text-[10.5px] font-mono uppercase tracking-[0.12em] text-neutral-400">
                    // Collaborate
                  </p>
                </div>
                <span className="w-7 h-7 rounded-full bg-white text-[#1a1a1a] flex items-center justify-center group-hover:scale-105 group-hover:rotate-12 transition-transform duration-300 shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>
        ) : (
          <div
            {...revealProps}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
          >
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.number}
                className="group h-full rounded-[26px] bg-[#f8f9fa] hover:bg-white border border-black/[0.08] hover:border-black/20 p-4 sm:p-5 flex flex-col justify-between gap-5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)]"
              >
                <div className="relative aspect-[4/4.2] w-full rounded-[20px] overflow-hidden bg-[#e4e6e8] border border-black/[0.06] flex items-center justify-center">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center grayscale contrast-[1.06] brightness-[1.01] transition-all duration-500 ease-out group-hover:scale-[1.045] group-hover:contrast-[1.12]"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-[#1a1a1a] text-white flex items-center justify-center font-mono font-bold text-sm tracking-wider shadow-xs">
                      {member.initials}
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/[0.08] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-white/85 backdrop-blur-xs border border-black/[0.06] text-[10px] font-mono text-neutral-500 transition-colors duration-300 group-hover:bg-[#1a1a1a] group-hover:text-white group-hover:border-[#1a1a1a]">
                    {member.number}
                  </span>
                </div>

                <div className="px-1 pb-1 flex items-end justify-between gap-2">
                  <div className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1a1a1a]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 font-semibold group-hover:text-neutral-700 transition-colors duration-300">
                      {member.role}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] mb-1.5 opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shrink-0"
                  />
                </div>
              </div>
            ))}

            {/* 8th Balance Card: Collaborations / Careers */}
            <Link
              href="/contact"
              className="group h-full rounded-[26px] bg-[#141414] text-white border border-black/[0.08] p-6 flex flex-col justify-between gap-6 hover:bg-black hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.16)] transition-all duration-300 ease-out"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-neutral-400">
                  // COLLABORATE
                </span>
                <span className="w-8 h-8 rounded-full bg-white text-[#1a1a1a] flex items-center justify-center group-hover:scale-105 group-hover:rotate-12 transition-transform duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  Build with us.
                </h3>
                <p className="mt-2 text-[13px] text-neutral-400 leading-relaxed">
                  Work directly with our engineering and leadership core.
                </p>
              </div>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
