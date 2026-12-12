"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuCalendar as Calendar, LuMapPin as MapPin } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";
import SectionHeading from "./SectionHeading";
import ImageCarousel from "./ImageCarousel";
import { AlbumGallery } from "./Gallery";

interface OrgExperience {
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string[];
}

const orgDocs = [
  Array.from({ length: 6 }, (_, index) => `/documentation/org-sc/${index + 1}.webp`),
  Array.from({ length: 3 }, (_, index) => `/documentation/org-oc/${index + 1}.webp`),
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export default function ExperienceOrg() {
  const { t } = useLanguage();
  const [openGallery, setOpenGallery] = useState<{ index: number; start: number } | null>(null);

  const orgData: OrgExperience[] = [
    {
      title: t("org.experience1.title") as string,
      organization: t("org.experience1.organization") as string,
      period: t("org.experience1.period") as string,
      location: t("org.experience1.location") as string,
      description: t("org.experience1.description") as string[],
    },
    {
      title: t("org.experience2.title") as string,
      organization: t("org.experience2.organization") as string,
      period: t("org.experience2.period") as string,
      location: t("org.experience2.location") as string,
      description: t("org.experience2.description") as string[],
    },
  ];

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="max-w-7xl mx-auto">
      {/* Header */}
      <SectionHeading title={t("org.title") as string} subtitle={t("org.subtitle") as string} />

      {/* Showcase cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch" suppressHydrationWarning>
        {orgData.map((exp, index) => (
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
                images={orgDocs[index].map((src) => ({ src, title: exp.organization }))}
                onImageClick={(start) => setOpenGallery({ index, start })}
                className="aspect-[4/3]"
                sizes="(max-width: 768px) 100vw, 460px"
                showCaption={false}
              />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              {/* Period + location meta */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-accent-600 dark:text-accent-400 font-semibold" suppressHydrationWarning>
                  <Calendar size={13} className="shrink-0" />
                  <span suppressHydrationWarning>{exp.period}</span>
                </span>
                <span className="hidden sm:block h-3.5 w-px bg-[color:var(--line)]" aria-hidden />
                <span className="inline-flex items-center gap-1.5 muted" suppressHydrationWarning>
                  <MapPin size={13} className="text-accent-600 dark:text-accent-400 shrink-0" />
                  <span suppressHydrationWarning>{exp.location}</span>
                </span>
              </div>

              {/* Title + organization */}
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white leading-tight mb-1.5" suppressHydrationWarning>
                {exp.title}
              </h3>
              <p className="text-accent-600 dark:text-accent-400 font-semibold text-sm mb-5" suppressHydrationWarning>
                {exp.organization}
              </p>

              <div className="flex-1 border-t border-[color:var(--line)] pt-4">
                <ul className="space-y-2" suppressHydrationWarning>
                  {exp.description.map((item, idx) => (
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
            images={orgDocs[openGallery.index].map((src) => ({ src, title: orgData[openGallery.index].organization }))}
            initialIndex={openGallery.start}
            onClose={() => setOpenGallery(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
