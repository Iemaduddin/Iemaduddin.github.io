"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { LuGithub as Github, LuLinkedin as Linkedin, LuMail as Mail, LuChevronDown as ChevronDown, LuFileText as FileText, LuArrowUpRight as ArrowUpRight, LuMapPin as MapPin } from "react-icons/lu";
import Image from "next/image";
import { useLanguage } from "../contexts/LanguageContext";
import { scrollToSection } from "../lib/lenis";
import CvPreview from "./CvPreview";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Jumbotron() {
  const { t } = useLanguage();
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden px-4 sm:px-6 pt-28 pb-20">
      {/* Backdrop */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 grid-backdrop opacity-[0.55] dark:opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div className="absolute top-[-10%] right-[-5%] w-[560px] h-[560px] rounded-full glow-orb blur-2xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[420px] h-[420px] rounded-full bg-emerald-500/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-14 lg:gap-10 items-center">
          {/* Text */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="pt-6 lg:pt-0">
            <motion.p variants={itemVariants} className="eyebrow mb-5" suppressHydrationWarning>
              {t("jumbotron.eyebrow")}
            </motion.p>

            <motion.h1 variants={itemVariants} className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.035em] text-[clamp(4rem,13vw,10rem)]" suppressHydrationWarning>
              <span className="block text-zinc-900 dark:text-white">
                DIDIN
                <span className="ml-[0.06em] inline-block h-[0.13em] w-[0.13em] rounded-full bg-accent-500 dark:bg-accent-400" aria-hidden />
              </span>
              <span className="mt-[0.12em] block text-outline-fine text-[0.36em] font-semibold tracking-[0.22em] leading-none">IEMADUDDIN</span>
            </motion.h1>

            <motion.div variants={itemVariants} className="mt-7 space-y-1">
              <h2 className="text-xl sm:text-2xl md:text-[28px] font-semibold text-zinc-900 dark:text-white leading-snug" suppressHydrationWarning>
                {t("jumbotron.rolePrefix")} <span className="text-gradient">Full-Stack Developer</span>
              </h2>
              <p className="text-xl sm:text-2xl md:text-[28px] font-semibold text-zinc-500 dark:text-zinc-400 leading-snug">
                Web &amp; Software Engineer
              </p>
            </motion.div>

            <motion.p variants={itemVariants} className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed muted" suppressHydrationWarning>
              {t("jumbotron.description")}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToSection("#projects", 80)}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent-500 text-white text-sm font-semibold shadow-glow-sm hover:bg-accent-400 transition-all"
              >
                <span suppressHydrationWarning>{t("jumbotron.viewProjects")}</span>
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => scrollToSection("#contact", 80)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-accent-500/40 bg-accent-500/10 text-sm font-semibold text-accent-700 dark:text-accent-200 dark:border-accent-400/30 dark:bg-accent-500/10 hover:bg-accent-500/15 hover:border-accent-500/60 dark:hover:border-accent-400/50 transition-all"
              >
                <Mail size={16} />
                <span suppressHydrationWarning>{t("jumbotron.getInTouch")}</span>
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <a href="https://github.com/Iemaduddin" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 rounded-full border border-[color:var(--line)] text-zinc-500 dark:text-zinc-400 hover:text-accent-500 hover:border-accent-400/50 transition-colors">
                  <Github size={18} />
                </a>
                <a href="https://linkedin.com/in/iemaduddin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-full border border-[color:var(--line)] text-zinc-500 dark:text-zinc-400 hover:text-accent-500 hover:border-accent-400/50 transition-colors">
                  <Linkedin size={18} />
                </a>
              </div>
              <span className="hidden sm:block h-5 w-px bg-[color:var(--line)]" aria-hidden />
              <button onClick={() => setCvOpen(true)} className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider muted hover:text-accent-500 transition-colors" suppressHydrationWarning>
                <FileText size={15} />
                {t("about.previewCV")}
              </button>
            </motion.div>
          </motion.div>

          {/* Photo */}
          <motion.div variants={imageVariants} initial="hidden" animate="visible" className="relative flex justify-center lg:justify-end">
            <div className="relative w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[420px] lg:h-[420px]">
              <div className="absolute -inset-8 rounded-full glow-orb blur-2xl animate-pulse-glow" aria-hidden />
              <div className="absolute -inset-5 rounded-full border border-dashed border-accent-400/25 animate-spin-slow" aria-hidden />
              <motion.div
                whileHover={{ scale: 1.045, rotate: 1.5 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="absolute inset-0 rounded-full overflow-hidden ring-1 ring-accent-400/40 shadow-glow hover:shadow-[0_0_55px_rgba(45,212,191,0.38)]"
              >
                <Image src="/_foto_didin.png" alt="Iemaduddin" fill className="object-cover" priority sizes="(max-width: 640px) 260px, (max-width: 1024px) 340px, 420px" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent" />
              </motion.div>

              {/* Availability badge */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="absolute top-2 -right-2 sm:top-4 sm:-right-6 flex items-center gap-2 rounded-full border border-accent-400/30 bg-[color:var(--surface)] px-3 py-2 backdrop-blur-md shadow-lg"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200" suppressHydrationWarning>
                  {t("jumbotron.available")}
                </span>
              </motion.div>

              {/* Info card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.5 }}
                className="absolute -bottom-3 -left-4 sm:bottom-2 sm:-left-10 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 backdrop-blur-md shadow-xl"
              >
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-lg bg-accent-500/10 text-accent-500">
                    <MapPin size={14} />
                  </span>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.18em] muted" suppressHydrationWarning>
                      {t("contact.location")}
                    </p>
                    <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-100" suppressHydrationWarning>
                      Bangkalan, Jawa Timur
                    </p>
                  </div>
                </div>
                <div className="mt-2 border-t border-[color:var(--line)] pt-2">
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">iemaduddin17@gmail.com</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-5 left-0 right-0 flex justify-center z-10 pointer-events-none">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          type="button"
          aria-label={t("jumbotron.scrollDown") as string}
          onClick={() => scrollToSection("#about", 80)}
          className="pointer-events-auto flex flex-col items-center gap-1.5 text-zinc-400 dark:text-zinc-500 hover:text-accent-500 transition-colors"
        >
          <span className="text-[9px] font-semibold uppercase tracking-[0.3em]" suppressHydrationWarning>
            {t("jumbotron.scrollDown")}
          </span>
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
            <ChevronDown size={16} />
          </motion.span>
        </motion.button>
      </div>

      <CvPreview open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  );
}
