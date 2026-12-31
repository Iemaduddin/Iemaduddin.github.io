"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LuCalendar as Calendar, LuMapPin as MapPin, LuBuilding2 as Building2, LuBookOpen as BookOpen, LuExternalLink as ExternalLink } from "react-icons/lu";
import { FaWhatsapp, FaTiktok } from "react-icons/fa6";
import { useLanguage } from "../contexts/LanguageContext";
import SectionHeading from "./SectionHeading";
import ImageCarousel from "./ImageCarousel";
import { AlbumGallery } from "./Gallery";

interface WorkLink {
  label: string;
  url: string;
  kind?: "catalog" | "whatsapp" | "tiktok";
}

interface WorkExperience {
  position: string;
  company: string;
  companyUrl?: string;
  companyLogo?: string;
  links?: WorkLink[];
  period: string;
  location: string;
  type: string;
  description: string[];
}

interface WorkDoc {
  src: string;
  title?: string;
}

const workDocs: WorkDoc[][] = [
  [
    { src: "/documentation/webkecil/pondok-pesantren.webp", title: "Pondok Pesantren" },
    { src: "/documentation/webkecil/florist.webp", title: "Florist" },
    { src: "/documentation/webkecil/kost-management.webp", title: "Kost Management" },
    { src: "/documentation/webkecil/villa-rental.webp", title: "Villa Rental" },
    { src: "/documentation/webkecil/kursus-online.webp", title: "Kursus Online" },
    { src: "/documentation/webkecil/furniture-kayu-jati.webp", title: "Furniture Kayu Jati" },
    { src: "/documentation/webkecil/studio-fotografi.webp", title: "Studio Fotografi" },
  ],
  [{ src: "/documentation/wgi.jpg" }],
  [{ src: "/documentation/lasbon.webp" }],
  Array.from({ length: 11 }, (_, index) => ({ src: `/documentation/intern-sai/${index + 1}.webp` })),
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

export default function ExperienceWork() {
  const { t } = useLanguage();
  const [openGallery, setOpenGallery] = useState<{ index: number; start: number } | null>(null);

  const workData: WorkExperience[] = [
    {
      position: t("work.experience1.position") as string,
      company: t("work.experience1.company") as string,
      companyUrl: t("work.experience1.companyUrl") as string,
      companyLogo: "/documentation/webkecil/webkecilstudio.png",
      links: [
        {
          label: t("work.experience1.link1.label") as string,
          url: t("work.experience1.link1.url") as string,
          kind: "catalog",
        },
        {
          label: t("work.experience1.link2.label") as string,
          url: t("work.experience1.link2.url") as string,
          kind: "whatsapp",
        },
        {
          label: t("work.experience1.link3.label") as string,
          url: t("work.experience1.link3.url") as string,
          kind: "tiktok",
        },
      ],
      period: t("work.experience1.period") as string,
      location: t("work.experience1.location") as string,
      type: t("work.experience1.type") as string,
      description: t("work.experience1.description") as string[],
    },
    {
      position: t("work.experience2.position") as string,
      company: t("work.experience2.company") as string,
      period: t("work.experience2.period") as string,
      location: t("work.experience2.location") as string,
      type: t("work.experience2.type") as string,
      description: t("work.experience2.description") as string[],
    },
    {
      position: t("work.experience3.position") as string,
      company: t("work.experience3.company") as string,
      period: t("work.experience3.period") as string,
      location: t("work.experience3.location") as string,
      type: t("work.experience3.type") as string,
      description: t("work.experience3.description") as string[],
    },
    {
      position: t("work.experience4.position") as string,
      company: t("work.experience4.company") as string,
      period: t("work.experience4.period") as string,
      location: t("work.experience4.location") as string,
      type: t("work.experience4.type") as string,
      description: t("work.experience4.description") as string[],
    },
  ];

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="max-w-7xl mx-auto">
      {/* Header */}
      <SectionHeading title={t("work.title") as string} subtitle={t("work.subtitle") as string} />

      {/* Editorial zig-zag list */}
      <div className="max-w-6xl mx-auto" suppressHydrationWarning>
        {workData.map((exp, index) => (
          <motion.article
            key={index}
            variants={itemVariants}
            className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 lg:gap-14 py-9 sm:py-12 border-b border-[color:var(--line)] last:border-b-0"
            suppressHydrationWarning
          >
            {/* Media */}
            <div className={`relative min-w-0 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-accent-600 dark:text-accent-400" suppressHydrationWarning>
                  <Calendar size={13} className="shrink-0" />
                  <span suppressHydrationWarning>{exp.period}</span>
                </span>
                <span className="hidden sm:block h-3.5 w-px bg-[color:var(--line)]" aria-hidden />
                <span className="inline-flex items-center gap-1.5 muted" suppressHydrationWarning>
                  <MapPin size={13} className="text-accent-600/70 dark:text-accent-400/70 shrink-0" />
                  <span suppressHydrationWarning>{exp.location}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--line)] px-2.5 py-0.5 font-medium text-zinc-600 dark:text-zinc-300" suppressHydrationWarning>
                  <Building2 size={11} className="text-accent-600/70 dark:text-accent-400/70 shrink-0" />
                  <span suppressHydrationWarning>{exp.type}</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-zinc-900 dark:text-white leading-tight mb-1" suppressHydrationWarning>
                {exp.position}
              </h3>
              <div className={exp.links && exp.links.length > 0 ? "mb-3" : "mb-5"}>
                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent-600 dark:text-accent-400 font-semibold text-sm sm:text-base hover:underline"
                    suppressHydrationWarning
                  >
                    {exp.companyLogo && (
                      <Image
                        src={exp.companyLogo}
                        alt={`${exp.company} logo`}
                        width={32}
                        height={32}
                        className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg object-cover border border-[color:var(--line)] bg-white shrink-0"
                      />
                    )}
                    <span suppressHydrationWarning>{exp.company}</span>
                    <ExternalLink size={14} className="shrink-0" />
                  </a>
                ) : (
                  <p className="inline-flex items-center gap-2 text-accent-600 dark:text-accent-400 font-semibold text-sm sm:text-base" suppressHydrationWarning>
                    {exp.companyLogo && (
                      <Image
                        src={exp.companyLogo}
                        alt={`${exp.company} logo`}
                        width={32}
                        height={32}
                        className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg object-cover border border-[color:var(--line)] bg-white shrink-0"
                      />
                    )}
                    <span suppressHydrationWarning>{exp.company}</span>
                  </p>
                )}
              </div>
              {exp.links && exp.links.length > 0 && (
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  {exp.links.map((link) => {
                    const Icon = link.kind === "whatsapp" ? FaWhatsapp : link.kind === "tiktok" ? FaTiktok : BookOpen;
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 transition-colors hover:border-accent-500 hover:text-accent-600 dark:hover:text-accent-400"
                        suppressHydrationWarning
                      >
                        <Icon size={12} className="text-accent-600/70 dark:text-accent-400/70 shrink-0" />
                        <span suppressHydrationWarning>{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
              <ImageCarousel
                images={workDocs[index].map((doc) => ({ src: doc.src, title: doc.title ?? exp.company }))}
                onImageClick={(start) => setOpenGallery({ index, start })}
                className="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </div>

            {/* Content */}
            <div className={`min-w-0 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
              <ul className="space-y-2" suppressHydrationWarning>
                {exp.description.map((item, idx) => (
                  <li key={idx} className="muted flex items-start gap-3 text-sm leading-relaxed">
                    <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-accent-600 dark:bg-accent-500" />
                    <span suppressHydrationWarning>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {openGallery !== null && (
          <AlbumGallery
            images={workDocs[openGallery.index].map((doc) => ({ src: doc.src, title: doc.title ?? workData[openGallery.index].position, description: workData[openGallery.index].company }))}
            initialIndex={openGallery.start}
            onClose={() => setOpenGallery(null)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
