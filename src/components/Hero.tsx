"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Sparkles, MapPin, GraduationCap, Briefcase, Code2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";

export function Hero() {
  const { profile, contacts } = portfolioData;
  const heroRef = useRef<HTMLElement>(null);
  const [activeRole, setActiveRole] = useState(0);

  // Cursor / touch reactive coordinates (-0.5 to 0.5)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });

  const cardRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const cardRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const auraX = useTransform(smoothX, [-0.5, 0.5], [-36, 36]);
  const auraY = useTransform(smoothY, [-0.5, 0.5], [-36, 36]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 flex items-center overflow-hidden"
    >
      {/* Interactive Cosmic Aura */}
      <motion.div
        aria-hidden="true"
        style={{ x: auraX, y: auraY }}
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full bg-gradient-to-tr from-[#4975fe]/25 via-[#eb9eff]/18 to-[#9cfce8]/20 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full space-glass px-4 py-1.5 text-xs font-mono text-[#d8e3ff]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9cfce8] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#9cfce8]" />
            </span>
            <span>{profile.statusBadge}</span>
          </div>

          {/* Name */}
          <div className="space-y-3">
            <h1 className="font-[family-name:var(--font-unbounded)] text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.12] text-white">
              {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="text-iridescent block sm:inline">
                {profile.name.split(" ").slice(2).join(" ")}
              </span>
            </h1>

            {/* Interactive Role Selector */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {profile.roles.map((role, idx) => {
                const isActive = activeRole === idx;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setActiveRole(idx)}
                    onMouseEnter={() => setActiveRole(idx)}
                    className={`rounded-full px-3.5 py-1 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-white/15 text-white border border-[#9cfce8]/50 shadow-[0_0_16px_rgba(156,252,232,0.22)]"
                        : "bg-white/[0.04] text-[#a6b2d8] border border-white/10 hover:text-white"
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Signature Line */}
          <p className="text-base sm:text-lg text-[#c7d2f2] max-w-2xl leading-relaxed">
            {profile.signatureLine}
          </p>

          {/* 1-Minute Recruiter Quick Facts (stacked on separate lines) */}
          <div className="flex flex-col gap-2 text-xs sm:text-sm font-mono text-[#9eb0e6]">
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#8fa7ff] shrink-0" />
              <span>{profile.campus} · {profile.semester}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#eb9eff] shrink-0" />
              <span>{profile.location}</span>
            </span>
            <span className="inline-flex items-start gap-2">
              <Briefcase className="w-4 h-4 text-[#9cfce8] shrink-0 mt-0.5" />
              <span>{profile.availability.join(" · ")}</span>
            </span>
          </div>

          {/* Pill Glow CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="pill-glow-primary rounded-full px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>View Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={profile.cvUrl}
              download={profile.cvFilename}
              onClick={() => trackEvent("cv_download", { location: "hero" })}
              className="pill-glow-dark rounded-full px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#9cfce8]" />
              <span>Download CV</span>
            </a>

            <a
              href={contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("contact_click", { channel: "github", location: "hero" })}
              className="pill-glow-dark rounded-full px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-2"
            >
              <Code2 className="w-4 h-4 text-[#eb9eff]" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Cursor-Reactive Holographic Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <motion.div
            style={{
              rotateX: cardRotateX,
              rotateY: cardRotateY,
              transformPerspective: 1000,
            }}
            className="relative w-full max-w-[340px] sm:max-w-[380px]"
          >
            {/* Iridescent outer halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-br from-[#4975fe] via-[#eb9eff] to-[#9cfce8] opacity-55 blur-lg"
            />

            {/* Main glass frame */}
            <div className="relative rounded-[2rem] space-glass p-3 overflow-hidden">
              <div className="relative aspect-[4/5] w-full rounded-[1.5rem] overflow-hidden bg-[#f5f4f8]">
                <Image
                  src={profile.heroImage}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 340px, 380px"
                  className="object-cover object-top scale-[1.03]"
                />
                {/* Soft cosmic rim & bottom gradient blend */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050a4a]/80 via-transparent to-[#4975fe]/15 pointer-events-none"
                />

                {/* Floating Caption Inside Frame */}
                <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-[#040724]/75 backdrop-blur-md border border-white/15 px-3.5 py-2.5 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#9cfce8]">
                      {profile.roles[activeRole]}
                    </p>
                    <p className="text-xs font-medium text-white">
                      {profile.campus} · Software Eng.
                    </p>
                  </div>
                  <Sparkles className="w-4 h-4 text-[#eb9eff] shrink-0" />
                </div>
              </div>
            </div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
