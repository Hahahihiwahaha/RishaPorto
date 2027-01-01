"use client";

import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-6xl rounded-full border border-[#8fa7ff]/22 bg-[#050821]/90 backdrop-blur-xl shadow-[0_14px_40px_rgba(2,4,24,0.65)] px-4 py-2.5 sm:px-6 flex items-center justify-between"
      >
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-wider text-white group"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#4975fe] via-[#eb9eff] to-[#9cfce8] shadow-[0_0_12px_#9cfce8] group-hover:scale-125 transition-transform"
          />
          <span className="font-[family-name:var(--font-unbounded)] text-xs sm:text-sm tracking-tight">
            RISHA<span className="text-[#8fa7ff]">.DEV</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium text-[#c5d0f2] hover:text-white hover:bg-white/10 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={portfolioData.contacts.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("contact_click", { channel: "whatsapp", location: "navbar" })}
            className="pill-glow-primary rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold flex items-center gap-2"
            aria-label="Get in Touch via WhatsApp (opens in new tab)"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-[#c5d0f2] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="md:hidden mx-auto max-w-6xl mt-2 rounded-3xl border border-[#8fa7ff]/20 bg-[#070b2e]/[0.97] backdrop-blur-xl shadow-[0_18px_50px_rgba(2,4,24,0.7)] p-4"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-[#d8e0fa] hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
