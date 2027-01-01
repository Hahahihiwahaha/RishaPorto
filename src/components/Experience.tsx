"use client";

import { useState } from "react";
import { Award, BadgeCheck, ChevronDown, Sparkles, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const orgColorMap: Record<string, string> = {
  Organization: "#4975FE",
  Committee: "#EB9EFF",
};

export function Experience() {
  const { experiences } = portfolioData;
  const orgItems = experiences.filter((e) => e.category === "Organization" || e.category === "Committee");
  const awardItems = experiences.filter((e) => e.category === "Certification" || e.category === "Achievement");
  const [expandedId, setExpandedId] = useState<string>(orgItems[0]?.id ?? "");

  return (
    <section id="experience" className="relative px-4 sm:px-6 py-24 sm:py-32 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 sm:mb-16 [&>div]:mb-0">
          <SectionHeading
            index="04"
            label="Experience & Certifications"
            title="Leadership, collaboration, and achievements."
            subtitle="Click an organization card to see the details of my contributions."
          />
        </div>

        {/* Rule of 8 grid: gap-8 (32px) mobile, lg:gap-12 (48px) desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Hardware-accelerated CSS Grid Accordion (no backdrop-filter lag) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8fa7ff]">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Organizations &amp; Committees</span>
            </h3>

            <div className="flex flex-col gap-6">
              {orgItems.map((item) => {
                const isOpen = expandedId === item.id;
                const accent = orgColorMap[item.category] ?? "#8FA7FF";
                const panelId = `exp-panel-${item.id}`;
                return (
                  <article
                    key={item.id}
                    className={`rounded-3xl bg-gradient-to-br from-[#0c123d]/95 to-[#050924]/98 border shadow-[0_14px_36px_rgba(2,4,24,0.5)] overflow-hidden transition-colors duration-200 ${
                      isOpen ? "border-[#8fa7ff]/45" : "border-[#8fa7ff]/15 hover:border-white/25"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setExpandedId(isOpen ? "" : item.id)}
                      className="w-full text-left p-6 sm:p-8 flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex flex-col gap-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: accent }}>
                            {item.category}
                          </span>
                          <span className="text-white/25">•</span>
                          <span className="font-mono text-xs text-[#9aa8d6]">{item.period}</span>
                        </div>
                        <h4 className="font-[family-name:var(--font-unbounded)] text-base sm:text-lg font-semibold text-white">
                          {item.organization}
                        </h4>
                        <p className="text-sm font-medium text-[#b5c2ef]">{item.role}</p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        {item.metric && (
                          <span className="hidden sm:inline-flex rounded-full bg-white/[0.06] border border-white/10 px-4 py-1.5 font-mono text-[11px] text-[#9cfce8]">
                            {item.metric}
                          </span>
                        )}
                        <span
                          className={`grid place-items-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-white transition-transform duration-300 ease-out will-change-transform ${
                            isOpen ? "rotate-180 border-[#9cfce8]/50 text-[#9cfce8]" : ""
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                    </button>

                    {/* Pure CSS Grid 0fr -> 1fr transition: smooth 60fps without JS reflow or backdrop-blur repaint */}
                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 sm:px-8 pb-8 pt-6 border-t border-white/[0.08] flex flex-col gap-4">
                          {item.metric && (
                            <span className="inline-flex sm:hidden w-fit rounded-full bg-white/[0.06] border border-white/10 px-4 py-1.5 font-mono text-[11px] text-[#9cfce8]">
                              {item.metric}
                            </span>
                          )}
                          <p className="text-sm text-[#c7d2f2] leading-relaxed">{item.summary}</p>
                          <ul className="flex flex-col gap-3">
                            {item.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-3 text-sm text-[#d6defa]">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                                  style={{ background: accent }}
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                          {item.photo && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={item.photo} alt={`${item.organization} documentation`} loading="lazy" className="mt-2 rounded-2xl border border-white/10 w-full h-auto" />
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right: Certifications & Achievements */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9cfce8]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Certifications &amp; Awards</span>
            </h3>

            <div className="flex flex-col gap-6">
              {awardItems.map((item) => {
                const isCert = item.category === "Certification";
                const Icon = isCert ? BadgeCheck : Award;
                const accent = isCert ? "#9CFCE8" : "#EB9EFF";
                return (
                  <article
                    key={item.id}
                    className="relative rounded-3xl bg-gradient-to-br from-[#0c123d]/95 to-[#050924]/98 border border-[#8fa7ff]/18 p-6 sm:p-8 shadow-[0_14px_36px_rgba(2,4,24,0.5)] overflow-hidden group hover:border-[#8fa7ff]/35 transition-colors"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-20"
                      style={{
                        background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
                      }}
                    />

                    <div className="relative flex items-start gap-4">
                      <span
                        className="grid place-items-center w-12 h-12 rounded-2xl shrink-0"
                        style={{ background: `${accent}1f`, border: `1px solid ${accent}44` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: accent }} aria-hidden="true" />
                      </span>

                      <div className="flex flex-col gap-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: accent }}>
                            {item.category}
                          </span>
                          <span className="font-mono text-xs text-[#9aa8d6]">· {item.period}</span>
                        </div>
                        <h4 className="font-[family-name:var(--font-unbounded)] text-base sm:text-lg font-semibold text-white leading-snug">
                          {item.role}
                        </h4>
                        <p className="text-xs sm:text-sm font-medium text-[#8fa7ff]">{item.organization}</p>
                        <p className="text-sm text-[#c2ccec] leading-relaxed pt-1">{item.summary}</p>
                        {item.metric && (
                          <div className="pt-2">
                            <span
                              className="inline-flex rounded-full px-3 py-1 font-mono text-[11px]"
                              style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}40` }}
                            >
                              {item.metric}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
