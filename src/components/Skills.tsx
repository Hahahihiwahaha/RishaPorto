"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { categoryColors, openProjectCaseStudy } from "@/lib/categories";

type ActiveNode = { type: "skill"; name: string } | { type: "project"; id: string } | null;

interface LinkPath {
  key: string;
  d: string;
  color: string;
}

export function Skills() {
  const { skillClusters, projects, softSkills, languages } = portfolioData;
  const [active, setActive] = useState<ActiveNode>({ type: "skill", name: "Unity" });
  const [paths, setPaths] = useState<LinkPath[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const skillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const projectRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // skill name -> { projectIds, accent }
  const skillIndex = useMemo(() => {
    const map: Record<string, { projectIds: string[]; accent: string }> = {};
    skillClusters.forEach((c) => c.skills.forEach((s) => (map[s.name] = { projectIds: s.projectIds, accent: c.accent })));
    return map;
  }, [skillClusters]);

  // Active pairs [skill, project]
  const links = useMemo<[string, string][]>(() => {
    if (!active) return [];
    if (active.type === "skill") {
      return (skillIndex[active.name]?.projectIds ?? []).map((pid) => [active.name, pid]);
    }
    return Object.entries(skillIndex)
      .filter(([, v]) => v.projectIds.includes(active.id))
      .map(([name]) => [name, active.id]);
  }, [active, skillIndex]);

  const linkedSkills = useMemo(() => new Set(links.map(([s]) => s)), [links]);
  const linksKey = active ? (active.type === "skill" ? `s:${active.name}` : `p:${active.id}`) : "none";
  const linkedProjects = useMemo(() => new Set(links.map(([, p]) => p)), [links]);

  const computePaths = useCallback(() => {
    const container = containerRef.current;
    if (!container || !window.matchMedia("(min-width: 1024px)").matches) {
      setPaths([]);
      return;
    }
    const cr = container.getBoundingClientRect();
    const next: LinkPath[] = [];
    links.forEach(([skill, pid]) => {
      const se = skillRefs.current[skill];
      const pe = projectRefs.current[pid];
      if (!se || !pe) return;
      const a = se.getBoundingClientRect();
      const b = pe.getBoundingClientRect();
      const x1 = a.right - cr.left;
      const y1 = a.top + a.height / 2 - cr.top;
      const x2 = b.left - cr.left;
      const y2 = b.top + b.height / 2 - cr.top;
      const dx = Math.max(40, (x2 - x1) / 2);
      next.push({
        key: `${skill}->${pid}`,
        d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
        color: skillIndex[skill]?.accent ?? "#8FA7FF",
      });
    });
    setPaths(next);
  }, [links, skillIndex]);

  useEffect(() => {
    const raf = requestAnimationFrame(computePaths);
    const ro = new ResizeObserver(() => computePaths());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", computePaths);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", computePaths);
    };
  }, [computePaths]);

  const activeSkillName = active?.type === "skill" ? active.name : null;
  const activeProjectId = active?.type === "project" ? active.id : null;
  const activeProject = projects.find((p) => p.id === activeProjectId);

  const caption = (() => {
    if (activeSkillName) {
      const count = skillIndex[activeSkillName]?.projectIds.length ?? 0;
      return `${activeSkillName} → used in ${count} project${count === 1 ? "" : "s"}`;
    }
    if (activeProject) return `${activeProject.name} ← built with ${linkedSkills.size} skill${linkedSkills.size === 1 ? "" : "s"}`;
    return "Select a skill or project to see its connections";
  })();

  return (
    <section id="skills" className="relative px-4 sm:px-6 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label="Skill Constellation"
          title="Skills linked to real projects."
          subtitle="No percentages. Hover or tap a skill to see which projects use it, or the other way around."
        />

        {/* Live caption */}
        <div className="mb-6 flex items-center gap-3 rounded-full space-glass px-4 py-2 w-fit max-w-full" aria-live="polite">
          <MousePointerClick className="w-4 h-4 text-[#9cfce8] shrink-0" aria-hidden="true" />
          <AnimatePresence mode="wait">
            <motion.span
              key={caption}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="font-mono text-xs sm:text-sm text-[#d8e3ff] truncate"
            >
              {caption}
            </motion.span>
          </AnimatePresence>
        </div>

        <div ref={containerRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-20">
          {/* Connection lines (desktop) */}
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 w-full h-full hidden lg:block overflow-visible z-20">
            <defs>
              <filter id="line-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {paths.map((p) => (
              <motion.path
                key={`${linksKey}|${p.key}`}
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth={1.6}
                strokeLinecap="round"
                filter="url(#line-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            ))}
          </svg>

          {/* Skill clusters */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {skillClusters.map((cluster, ci) => (
              <motion.div
                key={cluster.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: ci * 0.06 }}
                className="rounded-3xl space-glass p-5"
              >
                <h3 className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-4" style={{ color: cluster.accent }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: cluster.accent, boxShadow: `0 0 8px ${cluster.accent}` }} />
                  {cluster.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cluster.skills.map((skill) => {
                    const isActive = activeSkillName === skill.name;
                    const isLinked = linkedSkills.has(skill.name);
                    const dimmed = active !== null && !isActive && !isLinked;
                    return (
                      <button
                        key={skill.name}
                        ref={(el) => {
                          skillRefs.current[skill.name] = el;
                        }}
                        type="button"
                        aria-pressed={isActive}
                        onMouseEnter={() => setActive({ type: "skill", name: skill.name })}
                        onFocus={() => setActive({ type: "skill", name: skill.name })}
                        onClick={() => setActive({ type: "skill", name: skill.name })}
                        className={`relative rounded-full px-3 py-1.5 text-xs sm:text-[13px] font-medium border transition-all duration-200 cursor-pointer ${
                          isActive || isLinked ? "text-[#04071e]" : "text-[#d6defa] bg-white/[0.04] border-white/10 hover:border-white/30"
                        } ${dimmed ? "opacity-45" : "opacity-100"}`}
                        style={
                          isActive || isLinked
                            ? { background: cluster.accent, borderColor: cluster.accent, boxShadow: `0 0 18px ${cluster.accent}88` }
                            : undefined
                        }
                      >
                        {skill.name}
                        {skill.projectIds.length > 0 && (
                          <sup className={`ml-1 font-mono text-[9px] ${isActive || isLinked ? "text-[#04071e]/70" : "text-[#8fa7ff]"}`}>
                            {skill.projectIds.length}
                          </sup>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Project nodes */}
          <div className="lg:col-span-5 relative z-10">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#8fa7ff] mb-3 lg:hidden">Linked projects ↓</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {projects.map((project) => {
                const color = categoryColors[project.category];
                const isActive = activeProjectId === project.id;
                const isLinked = linkedProjects.has(project.id);
                const lit = isActive || isLinked;
                return (
                  <li key={project.id}>
                    <button
                      ref={(el) => {
                        projectRefs.current[project.id] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setActive({ type: "project", id: project.id })}
                      onFocus={() => setActive({ type: "project", id: project.id })}
                      onClick={() => openProjectCaseStudy(project.id)}
                      aria-label={`${project.name} — open case study`}
                      className={`group w-full flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-left border transition-all duration-200 cursor-pointer ${
                        lit ? "bg-white/[0.08]" : "bg-white/[0.025] border-white/[0.07] opacity-55 hover:opacity-100"
                      }`}
                      style={lit ? { borderColor: `${color}aa`, boxShadow: `0 0 22px ${color}33` } : undefined}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ background: color, boxShadow: lit ? `0 0 10px ${color}` : "none" }}
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-white truncate">{project.name}</span>
                          <span className="block text-[11px] font-mono text-[#94a3cf] truncate">{project.role}</span>
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#8fa7ff] shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Soft skills & languages */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8fa7ff] mr-1">Soft Skills</span>
            {softSkills.map((s) => (
              <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#c7d2f2]">
                {s}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8fa7ff] mr-1">Languages</span>
            {languages.map((l) => (
              <span key={l.name} className="rounded-full border border-white/10 px-3 py-1 text-xs text-[#c7d2f2]">
                {l.name} <span className="text-[#8fa7ff]">· {l.level}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
