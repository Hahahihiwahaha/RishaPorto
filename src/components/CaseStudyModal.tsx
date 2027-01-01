"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X, ExternalLink, Code2, PenTool, Gamepad2, AlertCircle, Lightbulb, Mountain, Trophy, Calendar, Building2, ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { categoryColors } from "@/lib/categories";
import { trackEvent } from "@/lib/analytics";

interface CaseStudyModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const color = categoryColors[project.category];
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const images = project.gallery?.length ? project.gallery : project.image ? [project.image] : [];
  const [imgIdx, setImgIdx] = useState(0);
  const currentImg = images[imgIdx];
  const isPortraitGallery = Boolean(project.previewImages?.length) || project.imageFit === "contain";
  const isScrollableGallery = Boolean(project.scrollableGallery);

  useEffect(() => {
    scrollViewportRef.current?.scrollTo({ top: 0 });
  }, [imgIdx]);

  // Focus management, Esc to close, simple focus trap, scroll lock
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const blocks = [
    { icon: AlertCircle, label: "Problem", text: project.problem, tint: "#EB9EFF" },
    { icon: Lightbulb, label: "Solution", text: project.solution, tint: "#9CFCE8" },
    { icon: Mountain, label: "Challenge", text: project.challenge, tint: "#8FA7FF" },
    { icon: Trophy, label: "Outcome", text: project.result, tint: "#4975FE" },
  ].filter((b): b is typeof b & { text: string } => Boolean(b.text?.trim()));

  const isVideo = /drive\.google|youtu|vimeo/.test(project.demoUrl ?? "");
  const isItch = /itch\.io/.test(project.demoUrl ?? "");
  const demoIcon = isVideo ? PlayCircle : isItch ? Gamepad2 : ExternalLink;
  const links = [
    { label: project.demoLabel ?? "Visit Website", url: project.demoUrl, icon: demoIcon },
    { label: "View Code", url: project.githubUrl, icon: Code2 },
    { label: "Figma Design", url: project.figmaUrl, icon: PenTool },
  ].filter((l): l is typeof l & { url: string } => Boolean(l.url));

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-[#01030f]/80 backdrop-blur-sm cursor-default"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] border border-[#8fa7ff]/20 bg-[#060a2c] shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
      >
        {/* Glow strip */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-8 pt-6 pb-4 bg-[#060a2c]/95 backdrop-blur-md border-b border-white/[0.06]">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color }}>
              {project.category} · Case Study
            </p>
            <h3 id="case-study-title" className="font-[family-name:var(--font-unbounded)] text-xl sm:text-2xl font-bold text-white mt-1">
              {project.name}
            </h3>
            <p className="text-sm text-[#b8c3e6] mt-1">{project.tagline}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="shrink-0 grid place-items-center w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 sm:px-8 py-6 space-y-6">
          {/* Visual / Adaptive Gallery (follows intrinsic photo aspect ratio within comfortable bounds) */}
          {currentImg && (
          <div className="flex flex-col gap-3">
            <div
              className={`relative rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center py-4 min-h-[240px] ${
                isScrollableGallery ? "px-4 sm:px-14" : "px-4 sm:px-12"
              }`}
              style={{
                background: `radial-gradient(circle at 30% 30%, ${color}35, transparent 60%), radial-gradient(circle at 75% 70%, #eb9eff28, transparent 55%), #070c34`,
              }}
            >
                <>
                  {isScrollableGallery ? (
                    <div
                      ref={scrollViewportRef}
                      tabIndex={0}
                      aria-label={`Scrollable mockup ${project.name} (${imgIdx + 1}/${images.length})`}
                      className="w-full max-h-[360px] sm:max-h-[430px] overflow-y-auto overscroll-contain rounded-xl border border-white/15 bg-[#050924] shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        key={currentImg}
                        src={currentImg}
                        alt={`Screenshot ${project.name} (${imgIdx + 1}/${images.length})`}
                        className="w-full h-auto block select-none"
                      />
                    </div>
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      key={currentImg}
                      src={currentImg}
                      alt={`Screenshot ${project.name} (${imgIdx + 1}/${images.length})`}
                      className="block rounded-xl border border-white/12 shadow-[0_14px_40px_rgba(0,0,0,0.55)] select-none"
                      style={{
                        width: "auto",
                        height: "auto",
                        maxHeight: isPortraitGallery ? "360px" : "380px",
                        maxWidth: "100%",
                        objectFit: "contain",
                      }}
                    />
                  )}
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-[#030617]/85 border border-white/15 text-white hover:bg-[#030617] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setImgIdx((i) => (i + 1) % images.length)}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-full bg-[#030617]/85 border border-white/15 text-white hover:bg-[#030617] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <span className="absolute bottom-3 right-3 rounded-full bg-[#030617]/85 border border-white/15 px-2.5 py-0.5 font-mono text-[11px] text-white/90">
                        {imgIdx + 1} / {images.length}
                      </span>
                    </>
                  )}
                </>
            </div>
            {isScrollableGallery && (
              <p className="text-center font-mono text-[11px] text-[#9cfce8]/85">
                ↕ Scroll inside the frame to explore the full-page mockup
              </p>
            )}
            {images.length > 1 && (
              <div className="flex items-center justify-center gap-2.5 flex-wrap pt-1">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    aria-label={`View image ${i + 1}`}
                    aria-current={i === imgIdx}
                    className={`relative rounded-lg overflow-hidden border transition-all cursor-pointer bg-[#050924] ${
                      isPortraitGallery ? "h-14 w-10" : "h-12 w-16"
                    } ${
                      i === imgIdx ? "border-[#9cfce8] scale-105 opacity-100" : "border-white/12 opacity-55 hover:opacity-90"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="w-full h-full block"
                      style={{ objectFit: "cover", objectPosition: "top center" }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          )}

          {/* Meta */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#8fa7ff]">Role</dt>
              <dd className="text-white font-semibold mt-0.5">{project.role}</dd>
            </div>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3">
              <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8fa7ff]">
                <Calendar className="w-3 h-3" aria-hidden="true" /> Period
              </dt>
              <dd className="text-white font-semibold mt-0.5">{project.period}</dd>
            </div>
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 px-4 py-3">
              <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8fa7ff]">
                <Building2 className="w-3 h-3" aria-hidden="true" /> Context
              </dt>
              <dd className="text-white font-semibold mt-0.5">{project.organization}</dd>
            </div>
          </dl>

          {/* Tech stack */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#8fa7ff] mb-2">Tech Stack</p>
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <li key={t} className="rounded-full px-3 py-1 text-xs font-medium text-white border" style={{ borderColor: `${color}55`, background: `${color}14` }}>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Problem / Solution / Challenge / Result */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {blocks.map(({ icon: Icon, label, text, tint }, i) => (
                <motion.section
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="rounded-2xl p-4 border border-white/10 bg-white/[0.035]"
                >
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-white mb-1.5">
                    <Icon className="w-4 h-4" style={{ color: tint }} aria-hidden="true" />
                    {label}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#c2ccec]">{text}</p>
                </motion.section>
            ))}
          </div>

          {/* Links */}
          {links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-1">
              {links.map(({ label, url, icon: Icon }, idx) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("project_link_click", {
                        project_id: project.id,
                        project_name: project.name,
                        link_label: label,
                        destination: url,
                      })
                    }
                    className={`${idx === 0 ? "pill-glow-primary" : "pill-glow-dark"} inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    {label}
                  </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
