"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ index, label, title, subtitle, align = "left" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={`mb-10 sm:mb-14 space-y-3 ${centered ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}
    >
      <p
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#9cfce8] ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="text-[#8fa7ff]/70">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-[#9cfce8] to-transparent" />
        <span>{label}</span>
      </p>
      <h2 className="font-[family-name:var(--font-unbounded)] text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
        {title}
      </h2>
      {subtitle && <p className="text-sm sm:text-base text-[#a6b2d8] leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}
