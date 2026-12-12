"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { LuGithub as Github, LuLinkedin as Linkedin, LuMail as Mail, LuFileText as FileText, LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";
import CvPreview from "./CvPreview";

const footerLinks = [
  { key: "nav.about", href: "#about" },
  { key: "nav.work", href: "#work" },
  { key: "nav.projects", href: "#projects" },
  { key: "nav.education", href: "#education" },
  { key: "nav.org", href: "#org" },
  { key: "nav.certificates", href: "#certificates" },
  { key: "nav.contact", href: "#contact" },
] as const;

export default function Footer() {
  const { t } = useLanguage();
  const [cvOpen, setCvOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/Iemaduddin", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/iemaduddin", label: "LinkedIn" },
    { icon: Mail, href: "mailto:iemaduddin17@gmail.com", label: "Email" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950 text-zinc-300">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-24 left-1/3 h-64 w-64 rounded-full glow-orb blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Didin<span className="text-accent-400">.</span>
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400" suppressHydrationWarning>
              {t("footer.build")}
            </p>
            <button type="button" onClick={() => setCvOpen(true)} className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-accent-400/50 hover:text-accent-300" suppressHydrationWarning>
              <FileText size={16} />
              {t("about.previewCV")}
            </button>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500" suppressHydrationWarning>
              {t("footer.quickLinks")}
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-zinc-400 transition-colors hover:text-accent-300" suppressHydrationWarning>
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500" suppressHydrationWarning>
              {t("footer.connect")}
            </h4>
            <div className="flex gap-2.5">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-white/10 p-2.5 text-zinc-400 transition-colors hover:border-accent-400/50 hover:text-accent-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
            <a href={`mailto:iemaduddin17@gmail.com`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-accent-300">
              iemaduddin17@gmail.com
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-zinc-500">
            Iemaduddin © {currentYear} — <span suppressHydrationWarning>{t("footer.rights")}</span>
          </p>
          <p className="text-xs text-zinc-600">Next.js · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
      <CvPreview open={cvOpen} onClose={() => setCvOpen(false)} />
    </footer>
  );
}
