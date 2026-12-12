"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuGraduationCap as GraduationCap, LuUniversity as University } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";
import SectionHeading from "./SectionHeading";
import ImageCarousel from "./ImageCarousel";
import { AlbumGallery } from "./Gallery";

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string[];
}

const educationDocs = [
  Array.from({ length: 5 }, (_, index) => `/documentation/polinema/${index + 1}.webp`),
  Array.from({ length: 6 }, (_, index) => `/documentation/sma/${index + 1}.webp`),
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Education() {
  const { t } = useLanguage();
  const [openGallery, setOpenGallery] = useState<{ index: number; start: number } | null>(null);

  const educationData: EducationItem[] = [
    {
      degree: t("education.experience1.degree") as string,
      institution: t("education.experience1.institution") as string,
      period: t("education.experience1.period") as string,
      description: t("education.experience1.description") as string[],
    },
    {
      degree: t("education.experience2.degree") as string,
      institution: t("education.experience2.institution") as string,
      period: t("education.experience2.period") as string,
      description: t("education.experience2.description") as string[],
    },
  ];

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="max-w-7xl mx-auto">
      {/* Header */}
      <SectionHeading title={t("education.title") as string} subtitle={t("education.subtitle") as string} />

      {/* Showcase cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch" suppressHydrationWarning>
        {educationData.map((edu, index) => (
          <motion.article
            key={index}
            variants={itemVariants}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] transition-all duration-300 hover:border-accent-400/50 hover:shadow-xl hover:shadow-accent-500/5"
            suppressHydrationWarning
          >
            <span
              aria-hidden
              className="pointer-events-none absolute right-4 top-4 z-10 select-none font-mono text-[11px] font-bold tracking-widest text-white/70"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="p-3 pb-0">
              <ImageCarousel
                images={educationDocs[index].map((src) => ({ src, title: edu.institution }))}
                onImageClick={(start) => setOpenGallery({ index, start })}
                className="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 460px"
                showCaption={false}
              />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              {/* Period + degree */}
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap size={16} className="text-accent-600 dark:text-accent-400" />
                <span className="text-sm font-semibold text-accent-600 dark:text-accent-400" suppressHydrationWarning>
                  {edu.period}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white leading-tight mb-2" suppressHydrationWarning>
                {edu.degree}
              </h3>

              <div className="flex items-start gap-2 mb-5">
                <University size={16} className="mt-0.5 text-accent-600 dark:text-accent-400 flex-shrink-0" />
                <p className="muted font-medium text-sm" suppressHydrationWarning>
                  {edu.institution}
                </p>
              </div>

              <div className="border-t border-[color:var(--line)] pt-4 flex-1">
                <ul className="space-y-2" suppressHydrationWarning>
                  {edu.description.map((item, idx) => (
                    <li key={idx} className="muted flex items-start gap-3 text-sm leading-relaxed">
                      <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-accent-600 dark:bg-accent-500" />
                      <span suppressHydrationWarning>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {openGallery !== null && (
          <AlbumGallery
            images={educationDocs[openGallery.index].map((src) => ({ src, title: educationData[openGallery.index].institution }))}
            initialIndex={openGallery.start}
            onClose={() => setOpenGallery(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
