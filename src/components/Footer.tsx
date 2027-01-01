"use client";

import { Briefcase, Download, Mail, MessageCircle } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "@/components/Contact";
import { openCookiePreferences, trackEvent } from "@/lib/analytics";

const footerPages = [
  { label: "Home", href: "#hero" },
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "My Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
];

export function Footer() {
  const { profile, contacts } = portfolioData;

  return (
    <footer className="relative z-10 bg-[#01030d]">
      {/* Crisp full-width top divider line separating Contact section from Footer section */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-[#4975fe]/20 via-[#9cfce8]/60 to-[#eb9eff]/20"
      />

      {/* Centered multi-column footer matching reference (About, Pages, Contact) */}
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-12">
          {/* Column 1: About */}
          <div className="flex flex-col gap-4">
            <a
              href="#hero"
              className="font-[family-name:var(--font-unbounded)] text-2xl font-bold tracking-tight text-white w-fit"
            >
              {profile.shortName}
            </a>
            <p className="text-sm text-[#9eb0e6] max-w-[260px] leading-relaxed">
              Software Engineering student crafting interactive games, mobile apps &amp; web experiences.
            </p>
          </div>

          {/* Column 2: Pages */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d8e3ff]">
              Pages
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#9eb0e6]">
              {footerPages.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#d8e3ff]">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#9eb0e6]">
              <li>
                <a
                  href={`mailto:${contacts.primaryEmail}`}
                  onClick={() => trackEvent("contact_click", { channel: "email", location: "footer" })}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#8fa7ff] shrink-0" aria-hidden="true" />
                  <span className="truncate">{contacts.primaryEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_click", { channel: "github", location: "footer" })}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 text-[#eb9eff] shrink-0" />
                  <span>{contacts.githubHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_click", { channel: "linkedin", location: "footer" })}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4 text-[#8fa7ff] shrink-0" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={contacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_click", { channel: "instagram", location: "footer" })}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#eb9eff] shrink-0" />
                  <span>{contacts.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={contacts.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_click", { channel: "whatsapp", location: "footer" })}
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#9cfce8] shrink-0" aria-hidden="true" />
                  <span>{contacts.primaryPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-3 hover:text-white transition-colors"
                >
                  <Briefcase className="w-4 h-4 text-[#8fa7ff] shrink-0" aria-hidden="true" />
                  <span>Portfolio</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom horizontal rule + Copyright (left) & Download CV pill (right) */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-[#7f8db8]">
            <p>© 2026 {profile.name}. All rights reserved.</p>
            <span aria-hidden="true" className="text-white/20">·</span>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="hover:text-white transition-colors cursor-pointer underline underline-offset-4 decoration-white/20"
            >
              Cookie Settings
            </button>
          </div>

          <a
            href={profile.cvUrl}
            download={profile.cvFilename}
            onClick={() => trackEvent("cv_download", { location: "footer" })}
            className="pill-glow-dark rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 border-[#8fa7ff]/35"
          >
            <Download className="w-4 h-4 text-[#9cfce8]" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
