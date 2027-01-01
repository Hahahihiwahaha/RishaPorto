"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";

export function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Contact() {
  const { contacts, profile } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    trackEvent("contact_click", { channel: "email_copy", location: "contact" });
    try {
      await navigator.clipboard.writeText(contacts.primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${contacts.primaryEmail}`;
    }
  };

  const socialChannels = [
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "risha-mufliha-safira",
      href: contacts.linkedin,
      icon: LinkedInIcon,
      accent: "#8fa7ff",
    },
    {
      id: "github",
      label: "GitHub",
      handle: `@${contacts.githubHandle}`,
      href: contacts.github,
      icon: GitHubIcon,
      accent: "#9cfce8",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: contacts.instagramHandle,
      href: contacts.instagram,
      icon: InstagramIcon,
      accent: "#eb9eff",
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-4 sm:px-6 py-24 sm:py-32 scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#040826]/70 via-[#070e3b]/65 to-[#03071c]"
    >
      {/* Top divider */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8fa7ff]/35 to-transparent"
      />

      {/* Ambient cosmic starlight dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(2px 2px at 14% 22%, rgba(156,252,232,0.75), transparent), radial-gradient(2.5px 2.5px at 84% 18%, rgba(235,158,255,0.75), transparent), radial-gradient(2px 2px at 22% 74%, rgba(143,167,255,0.7), transparent), radial-gradient(2.5px 2.5px at 78% 68%, rgba(156,252,232,0.7), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 flex flex-col items-center"
        >
          <span className="mb-5 grid place-items-center w-12 h-12 rounded-full bg-[#0a1142] border border-[#8fa7ff]/35 text-[#9cfce8] shadow-[0_0_24px_rgba(143,167,255,0.28)]">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </span>

          <h2
            id="contact-heading"
            className="font-[family-name:var(--font-unbounded)] text-3xl sm:text-5xl font-bold tracking-tight text-white"
          >
            Contact Me
          </h2>

          <p className="mt-4 max-w-md text-sm sm:text-base text-[#b5c2ef] leading-relaxed">
            {profile.statusBadge} — feel free to reach out directly via email, WhatsApp, or any platform below.
          </p>
        </motion.div>

        {/* Direct Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mx-auto max-w-xl rounded-3xl bg-gradient-to-b from-[#0b113d]/95 to-[#050924]/98 overflow-hidden border border-[#8fa7ff]/25 shadow-[0_24px_70px_rgba(2,4,24,0.7)]"
        >
          {/* Card Header Strip */}
          <div className="relative px-8 py-4 border-b border-white/10 bg-gradient-to-r from-[#4975fe]/22 via-[#5e55f0]/22 to-[#eb9eff]/22 text-center">
            <span aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#8fa7ff]/60" />
            <span className="text-sm font-semibold tracking-wide text-white">Let&apos;s Connect</span>
            <span aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#eb9eff]/60" />
          </div>

          <div className="p-6 sm:p-8 flex flex-col gap-6">
            {/* Primary Action Buttons (WhatsApp & Email) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
              <a
                href={contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("contact_click", { channel: "whatsapp", location: "contact" })}
                className="pill-glow-primary rounded-full px-6 py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`mailto:${contacts.primaryEmail}`}
                onClick={() => trackEvent("contact_click", { channel: "email_open", location: "contact" })}
                className="pill-glow-dark rounded-full px-6 py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#9cfce8]" aria-hidden="true" />
                <span>Send an Email</span>
              </a>
            </div>

            {/* Direct Copyable Email Box */}
            <div className="rounded-2xl bg-[#040720]/85 border border-white/12 px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="grid place-items-center w-9 h-9 rounded-xl bg-[#9cfce8]/12 border border-[#9cfce8]/25 text-[#9cfce8] shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#8fa7ff]">
                    Direct Email
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate">
                    {contacts.primaryEmail}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#d8e3ff] hover:text-white transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#9cfce8]" aria-hidden="true" />
                    <span className="text-[#9cfce8]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#8fa7ff]" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social / Developer Profiles Grid */}
            <div className="pt-2 border-t border-white/[0.08] flex flex-col gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8fa7ff]/70 text-center">
                Find Me On
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {socialChannels.map(({ id, label, handle, href, icon: Icon, accent }) => (
                  <a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("contact_click", { channel: id, location: "contact" })}
                    className="group rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-white/25 px-3.5 py-3 flex items-center justify-between gap-2 transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white leading-tight" style={{ color: accent }}>
                          {label}
                        </p>
                        <p className="text-[11px] text-[#a6b2d8] truncate mt-0.5">
                          {handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#8fa7ff]/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
