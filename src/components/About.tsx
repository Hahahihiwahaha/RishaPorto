"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Gamepad2, Smartphone, Globe, PenTool } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const focusAreas = [
  { icon: Gamepad2, label: "Game Programming", detail: "Unity · C# · Game Design", color: "#EB9EFF" },
  { icon: Smartphone, label: "Mobile Development", detail: "Kotlin · Flutter · Firebase", color: "#9CFCE8" },
  { icon: Globe, label: "Web Development", detail: "Laravel · PostGIS · Leaflet", color: "#4975FE" },
  { icon: PenTool, label: "UI/UX Design", detail: "Figma · User Flow · Prototype", color: "#8FA7FF" },
];

export function About() {
  const { profile, timeline, projects, experiences } = portfolioData;
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  const stats = [
    { value: profile.semester.replace(" Semester", ""), label: "Semester" },
    { value: `${projects.length}`, label: "Projects" },
    { value: `${experiences.filter((e) => e.category === "Organization" || e.category === "Committee").length}`, label: "Organizations" },
    { value: `${experiences.filter((e) => e.category === "Certification" || e.category === "Achievement").length}`, label: "Awards & Certs" },
  ];

  return (
    <section id="about" className="relative px-4 sm:px-6 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          label="About"
          title="A learning journey, from science to software."
          subtitle="A short summary of who I am, followed by a timeline that fills in as you scroll."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: sticky bio card */}
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28 rounded-3xl space-glass p-6 sm:p-7 space-y-6">
              <p className="text-sm sm:text-[15px] text-[#c7d2f2] leading-relaxed">{profile.about}</p>

              <dl className="grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3">
                    <dt className="text-[11px] font-mono uppercase tracking-wider text-[#8fa7ff]">{s.label}</dt>
                    <dd className="font-[family-name:var(--font-unbounded)] text-xl font-semibold text-white mt-0.5">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="space-y-2.5">
                {focusAreas.map(({ icon: Icon, label, detail, color }) => (
                  <li
                    key={label}
                    className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 border border-transparent hover:border-white/10 hover:bg-white/[0.04] transition-colors"
                  >
                    <span
                      className="grid place-items-center w-9 h-9 rounded-xl shrink-0"
                      style={{ background: `${color}1f`, boxShadow: `0 0 18px ${color}22` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-white">{label}</span>
                      <span className="block text-xs font-mono text-[#94a3cf] truncate">{detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>

          {/* Right: orbit timeline */}
          <div className="lg:col-span-7 relative">
            <ol ref={timelineRef} className="relative pl-8 sm:pl-10 space-y-8">
              {/* Track */}
              <span aria-hidden="true" className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-px bg-white/10" />
              {/* Scroll-filled glow */}
              <motion.span
                aria-hidden="true"
                style={{ scaleY: lineScale }}
                className="absolute left-[10px] sm:left-[14px] top-2 bottom-2 w-[3px] origin-top rounded-full bg-gradient-to-b from-[#9cfce8] via-[#8fa7ff] to-[#eb9eff] shadow-[0_0_14px_rgba(143,167,255,0.7)]"
              />

              {timeline.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-90px" }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="relative group"
                >
                  {/* Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 sm:-left-10 top-6 grid place-items-center w-6 h-6 sm:w-[30px] sm:h-[30px] rounded-full bg-[#050a2e] border border-[#8fa7ff]/40 group-hover:border-[#9cfce8] transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#9cfce8] shadow-[0_0_10px_#9cfce8]" />
                  </span>

                  <article className="rounded-3xl space-glass p-5 sm:p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#8fa7ff]/40">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs text-[#9cfce8]">
                        <span className="text-[#8fa7ff]/60">0{idx + 1} · </span>
                        {item.period}
                      </span>
                      <span className="rounded-full border border-[#eb9eff]/30 bg-[#eb9eff]/10 px-2.5 py-0.5 text-[11px] font-mono text-[#f3c8ff]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-unbounded)] text-base sm:text-lg font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#8fa7ff] mt-1">{item.institution}</p>
                    <p className="text-sm text-[#b8c3e6] leading-relaxed mt-3">{item.description}</p>
                    <ul className="flex flex-wrap gap-2 mt-4">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 text-xs text-[#d6defa]"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </article>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
