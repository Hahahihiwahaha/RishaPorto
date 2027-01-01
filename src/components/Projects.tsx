"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Gamepad2, Globe, Smartphone, PenTool } from "lucide-react";
import { portfolioData, type ProjectCategory, type ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { categoryColors } from "@/lib/categories";
import { trackEvent } from "@/lib/analytics";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", "Web & GIS", "Mobile", "Game Dev", "UI/UX"];

const categoryIcons: Record<ProjectCategory, typeof Globe> = {
  "Web & GIS": Globe,
  Mobile: Smartphone,
  "Game Dev": Gamepad2,
  "UI/UX": PenTool,
};

function ProjectCard({ project, onOpen }: { project: ProjectItem; onOpen: () => void }) {
  const color = categoryColors[project.category];
  const Icon = categoryIcons[project.category];

  // Spotlight that follows the pointer inside the card
  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={handleMove}
      aria-haspopup="dialog"
      aria-label={`Open case study: ${project.name}`}
      className="group relative h-full w-full text-left rounded-3xl space-glass overflow-hidden transition-transform duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
    >
      {/* Pointer spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{ background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), ${color}26, transparent 65%)` }}
      />
      {/* Iridescent rim on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl border opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderColor: `${color}80` }}
      />

      {/* Visual Stage */}
      <div
        className="relative z-10 m-2.5 mb-0 rounded-[1.25rem] overflow-hidden border border-white/[0.08] h-52 sm:h-56"
        style={{
          background: `radial-gradient(circle at 25% 25%, ${color}40, transparent 58%), radial-gradient(circle at 80% 78%, #eb9eff2e, transparent 52%), #060a2e`,
        }}
      >
        {project.previewImages && project.previewImages.length > 0 ? (
          /* Side-by-side layout for portrait mobile / AR card screenshots (zero stretching) */
          <div className="h-full w-full flex items-center justify-center gap-2.5 sm:gap-3.5 px-4 py-3">
            {project.previewImages.slice(0, 3).map((src, idx) => {
              const isCenter = idx === 1;
              return (
                <div
                  key={src}
                  className={`relative flex items-center justify-center rounded-xl overflow-hidden border border-white/15 bg-[#04071f] shadow-[0_10px_26px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-[1.03] ${
                    isCenter ? "h-[94%] z-10" : "h-[84%] opacity-90"
                  }`}
                  style={{ maxWidth: "31%" }}
                >
                  {/* Native img preserves intrinsic portrait aspect ratio with 0% chance of stretching */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${project.name} preview ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-auto max-w-full block select-none"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              );
            })}
          </div>
        ) : project.image ? (
          /* Landscape / web screenshot */
          <Image
            src={project.image}
            alt={`Screenshot ${project.name}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="transition-transform duration-500 group-hover:scale-105"
            style={{
              objectFit: project.imageFit === "contain" ? "contain" : "cover",
              objectPosition: project.imageFit === "contain" ? "center" : "top center",
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon className="w-10 h-10 text-white/80" aria-hidden="true" />
          </div>
        )}
        {project.highlight && (
          <span className="absolute top-3 left-3 z-20 rounded-full bg-[#030617]/85 backdrop-blur border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
            <span className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
            {project.highlight}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color }}>
            {project.category}
          </span>
          <span className="font-mono text-[11px] text-[#8b98c4]">{project.period}</span>
        </div>
        <h3 className="font-[family-name:var(--font-unbounded)] font-semibold text-white leading-snug text-lg">
          {project.name}
        </h3>
        <p className="text-xs font-medium text-[#8fa7ff] mt-1">{project.role}</p>
        <p className="text-sm text-[#b8c3e6] leading-relaxed mt-3 line-clamp-3">{project.tagline}</p>

        <div className="mt-auto pt-4 flex items-end justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map((t) => (
              <li key={t} className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5 text-[11px] text-[#d6defa]">
                {t}
              </li>
            ))}
            {project.techStack.length > 3 && (
              <li className="rounded-full px-2 py-0.5 text-[11px] text-[#8fa7ff]">+{project.techStack.length - 3}</li>
            )}
          </ul>
          <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full border border-white/15 text-white transition-all duration-300 group-hover:rotate-45" style={{ background: `${color}22` }}>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
}

export function Projects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter, projects]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [projects]);
  const openProject = projects.find((p) => p.id === openId) ?? null;

  const handleOpenProject = useCallback(
    (id: string, source: "card" | "skills" = "card") => {
      const target = projects.find((p) => p.id === id);
      if (!target) return;
      setOpenId(id);
      trackEvent("project_open", {
        project_id: target.id,
        project_name: target.name,
        category: target.category,
        source,
      });
    },
    [projects]
  );

  // Allow other sections (Skills, Terminal) to open a case study
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      handleOpenProject(id, "skills");
    };
    window.addEventListener("open-project", handler);
    return () => window.removeEventListener("open-project", handler);
  }, [handleOpenProject]);

  const close = useCallback(() => setOpenId(null), []);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  return (
    <section id="projects" className="relative px-4 sm:px-6 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              index="03"
              label="Projects"
              title="Things I've built."
              subtitle="Filter by field, then click a card to open its case study: problem, solution, and outcome."
            />
          </div>

          {/* Filter pills */}
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 rounded-full space-glass p-1.5 w-fit">
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(f);
                    trackEvent("project_filter", { category: f });
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active ? "text-[#04071e]" : "text-[#c5d0f2] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full pill-glow-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">
                    {f}
                    <span className={`ml-1.5 font-mono text-[10px] ${active ? "text-[#04071e]/60" : "text-[#8fa7ff]"}`}>{counts[f] ?? 0}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
                <motion.li
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <ProjectCard project={project} onOpen={() => handleOpenProject(project.id, "card")} />
                </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {isClient &&
        createPortal(
          <AnimatePresence>{openProject && <CaseStudyModal key={openProject.id} project={openProject} onClose={close} />}</AnimatePresence>,
          document.body
        )}
    </section>
  );
}
