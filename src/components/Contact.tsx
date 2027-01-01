"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Mail, Send } from "lucide-react";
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
  const { contacts } = portfolioData;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sends straight to the inbox via FormSubmit (no backend / API key needed).
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${contacts.primaryEmail}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `[Portfolio] ${subject}`,
          message,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) throw new Error();
      trackEvent("contact_click", { channel: "form_submit", location: "contact" });
      setStatus("sent");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  const handleCopyEmail = async () => {
    trackEvent("contact_click", { channel: "email_copy", location: "contact" });
    try {
      await navigator.clipboard.writeText(contacts.primaryEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${contacts.primaryEmail}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-4 sm:px-6 py-28 sm:py-36 scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#040826]/70 via-[#070e3b]/65 to-[#03071c]"
    >
      {/* Distinct top divider separating Experience section from Contact section */}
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
            "radial-gradient(2px 2px at 14% 22%, rgba(156,252,232,0.75), transparent), radial-gradient(2.5px 2.5px at 84% 18%, rgba(235,158,255,0.75), transparent), radial-gradient(2px 2px at 22% 74%, rgba(143,167,255,0.7), transparent), radial-gradient(2.5px 2.5px at 78% 68%, rgba(156,252,232,0.7), transparent), radial-gradient(1.5px 1.5px at 64% 36%, rgba(255,255,255,0.6), transparent), radial-gradient(1.5px 1.5px at 34% 44%, rgba(235,158,255,0.6), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Centered Header (Rule of 8: mb-6, mt-4, mb-12) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 flex flex-col items-center"
        >
          <span className="mb-6 grid place-items-center w-12 h-12 rounded-full bg-[#0a1142] border border-[#8fa7ff]/35 text-[#9cfce8] shadow-[0_0_24px_rgba(143,167,255,0.28)]">
            <Mail className="w-5 h-5" aria-hidden="true" />
          </span>

          <h2
            id="contact-heading"
            className="font-[family-name:var(--font-unbounded)] text-3xl sm:text-5xl font-bold tracking-tight text-white"
          >
            Let&apos;s Work Together!
          </h2>

          <p className="mt-4 max-w-md text-sm sm:text-base text-[#b5c2ef] leading-relaxed">
            Drop me a message directly — I read every email and usually reply within 24 hours.
          </p>
        </motion.div>

        {/* Centered Message Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="mx-auto max-w-xl rounded-3xl bg-gradient-to-b from-[#0b113d]/95 to-[#050924]/98 overflow-hidden border border-[#8fa7ff]/25 shadow-[0_24px_70px_rgba(2,4,24,0.7)]"
        >
          {/* Card Header Strip */}
          <div className="relative px-8 py-4 border-b border-white/10 bg-gradient-to-r from-[#4975fe]/22 via-[#5e55f0]/22 to-[#eb9eff]/22 text-center">
            <span aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#8fa7ff]/60" />
            <span className="text-sm font-semibold tracking-wide text-white">Send a Message</span>
            <span aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#eb9eff]/60" />
          </div>

          {/* Form Body (Rule of 8: p-6 / sm:p-8, gap-6 = 24px) */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-xs font-semibold text-[#d8e3ff]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full rounded-xl bg-[#040720]/80 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#8fa7ff]/40 focus:border-[#9cfce8] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-xs font-semibold text-[#d8e3ff]">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. hello@example.com"
                  className="w-full rounded-xl bg-[#040720]/80 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#8fa7ff]/40 focus:border-[#9cfce8] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-subject" className="text-xs font-semibold text-[#d8e3ff]">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What's this about?"
                className="w-full rounded-xl bg-[#040720]/80 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#8fa7ff]/40 focus:border-[#9cfce8] focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className="text-xs font-semibold text-[#d8e3ff]">
                Your Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Risha! I'd love to collaborate on..."
                className="w-full rounded-xl bg-[#040720]/80 border border-white/12 px-4 py-3 text-sm text-white placeholder:text-[#8fa7ff]/40 focus:border-[#9cfce8] focus:outline-none transition-colors resize-y"
              />
            </div>

            <div className="flex flex-col items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="pill-glow-primary rounded-full px-8 py-3.5 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
              </button>
              <p aria-live="polite" className="text-xs text-center min-h-[1rem]">
                {status === "sent" && <span className="text-[#9cfce8]">Message sent — thank you! I&apos;ll get back to you soon.</span>}
                {status === "error" && (
                  <span className="text-[#eb9eff]">
                    Something went wrong. Please email me directly at {contacts.primaryEmail}.
                  </span>
                )}
              </p>
            </div>

            {/* Bottom Reach Me On strip */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-col items-center gap-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8fa7ff]/65">
                Or Reach Me On
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-[#c7d2f2]">
                <a
                  href={contacts.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_click", { channel: "linkedin", location: "contact" })}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4 text-[#8fa7ff]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={contacts.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_click", { channel: "github", location: "contact" })}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-4 h-4 text-[#9cfce8]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={contacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("contact_click", { channel: "instagram", location: "contact" })}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#eb9eff]" />
                  <span>Instagram</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
                  title="Click to copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-[#9cfce8]" />
                  ) : (
                    <Mail className="w-4 h-4 text-[#9cfce8]" />
                  )}
                  <span>{copiedEmail ? "Email copied!" : contacts.primaryEmail}</span>
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
