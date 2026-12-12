"use client";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuCode as Code, LuChevronLeft as ChevronLeft, LuChevronRight as ChevronRight, LuX as X, LuImages as Images, LuCircleCheckBig as CheckCircle2, LuGithub as Github, LuMaximize2 as Maximize2, LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { AlbumGallery } from "../Gallery";
import { Project, projectsData } from "./Project-Data";
import { useLanguage } from "../../contexts/LanguageContext";
import SectionHeading from "../SectionHeading";

function ProjectCard({
  project,
  index,
  title,
  description,
  readMore,
  onOpen,
}: {
  project: Project;
  index: number;
  title: string;
  description: string;
  readMore: string;
  onOpen: (index: number) => void;
}) {
  const totalImages = project.images?.length ?? 0;
  const cover = project.images?.[0]?.src;
  const second = totalImages > 1 ? project.images?.[1]?.src : undefined;
  const visibleTech = project.technologies.slice(0, 4);
  const extraTech = project.technologies.length - visibleTech.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay: (index % 2) * 0.08 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] card-hover"
    >
      {/* Browser frame */}
      <div className="relative">
        <div className="flex items-center gap-2 border-b border-[color:var(--line)] bg-[color:var(--surface-muted)] px-3 py-2">
          <span className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-400/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </span>
          <span className="mx-auto flex max-w-[60%] items-center gap-1.5 truncate rounded-md border border-[color:var(--line)] bg-[color:var(--background)] px-2.5 py-0.5 text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="truncate">{project.slug}.dev</span>
          </span>
          <span className="w-10" aria-hidden />
        </div>

        <button type="button" onClick={() => onOpen(index)} aria-label={title} className="relative block w-full aspect-[16/10] overflow-hidden bg-ink-950/5 dark:bg-ink-950 cursor-pointer">
          {cover ? (
            <>
              <Image src={cover} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
              {second && <Image src={second} alt={title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100" />}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Code className="text-zinc-400 dark:text-zinc-600" size={56} />
            </div>
          )}

          {totalImages > 1 && (
            <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
              <Images size={12} />
              <span>{totalImages}</span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute bottom-3 right-3 z-10 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {readMore}
            <ArrowUpRight size={13} />
          </span>
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <span key={tech} className="rounded-full border border-[color:var(--line)] bg-[color:var(--background)] px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
              {tech}
            </span>
          ))}
          {extraTech > 0 && <span className="rounded-full border border-accent-500/25 bg-accent-500/5 px-2.5 py-0.5 text-[11px] font-medium text-accent-600 dark:text-accent-300">+{extraTech}</span>}
        </div>

        <h3 className="text-lg sm:text-xl font-bold leading-snug text-zinc-900 dark:text-white" suppressHydrationWarning>
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed muted" suppressHydrationWarning>
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[color:var(--line)] pt-4">
          <button
            type="button"
            onClick={() => onOpen(index)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-300 hover:text-accent-500 dark:hover:text-accent-200 transition-colors"
            suppressHydrationWarning
          >
            {readMore}
            <ArrowUpRight size={14} />
          </button>
          {project.repository && (
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Repository"
              className="p-2 rounded-lg border border-[color:var(--line)] text-zinc-500 dark:text-zinc-400 hover:text-accent-500 hover:border-accent-400/50 transition-colors"
            >
              <Github size={15} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [openProjectIndex, setOpenProjectIndex] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [visibleCount, setVisibleCount] = useState(6);
  const swiperRef = useRef<SwiperClass | null>(null);

  const project = openProjectIndex !== null ? projectsData[openProjectIndex] : null;
  const images = project?.images ?? [];
  const hasMore = visibleCount < projectsData.length;

  useEffect(() => {
    if (openProjectIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [openProjectIndex, fullscreen]);

  useEffect(() => {
    if (openProjectIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !fullscreen) {
        setOpenProjectIndex(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [openProjectIndex, fullscreen]);

  const openProject = (index: number) => {
    setOpenProjectIndex(index);
    setActiveSlide(0);
    setFullscreen(false);
  };

  const closeProject = () => {
    setOpenProjectIndex(null);
    setFullscreen(false);
  };

  return (
    <>
      <div className="w-full mx-auto relative">
        <SectionHeading title={t("projects.title") as string} subtitle={t("projects.subtitle") as string} />

        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          {projectsData.slice(0, visibleCount).map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              title={t(`projects.${project.slug}.title`) as string}
              description={t(`projects.${project.slug}.description`) as string}
              readMore={t("projects.readMore") as string}
              onOpen={openProject}
            />
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-10 sm:mt-12">
            <motion.button
              type="button"
              onClick={() => setVisibleCount((count) => Math.min(count + 6, projectsData.length))}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="px-6 py-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-accent-400/50 hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
              suppressHydrationWarning
            >
              {t("projects.showMore")}
            </motion.button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {openProjectIndex !== null && project && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[80] flex items-center justify-center p-3 sm:p-4"
            onClick={closeProject}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-[color:var(--background)] border border-[color:var(--line)] rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeProject}
                aria-label="Close"
                className="fixed top-5 right-5 z-[90] bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-full transition-all backdrop-blur-sm"
              >
                <X size={20} />
              </button>

              <div className="relative w-full shrink-0 p-3 sm:p-5">
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-ink-950">
                  {images.length > 1 ? (
                    <Swiper
                      key={`modal-${openProjectIndex}`}
                      modules={[Navigation, Pagination]}
                      spaceBetween={0}
                      slidesPerView={1}
                      navigation={{ nextEl: ".modal-next-btn", prevEl: ".modal-prev-btn" }}
                      pagination={{ clickable: true, el: ".modal-pagination" }}
                      onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                      }}
                      onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
                      className="w-full h-full"
                    >
                      {images.map((img, i) => (
                        <SwiperSlide key={i} className="bg-ink-950 h-full">
                          <div className="relative w-full h-full">
                            <Image src={img.src} alt={`${img.title}-${i}`} fill className="object-contain" />
                          </div>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  ) : images.length === 1 ? (
                    <div className="relative w-full h-full">
                      <Image src={images[0].src} alt={images[0].title} fill className="object-contain" />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Code className="text-zinc-600" size={64} />
                    </div>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="absolute top-6 left-6 z-20 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full">
                    {activeSlide + 1} / {images.length}
                  </div>
                )}

                {images.length > 0 && (
                  <button onClick={() => setFullscreen(true)} aria-label="View fullscreen" className="absolute bottom-6 right-6 z-20 bg-black/50 hover:bg-black/70 text-white p-2.5 rounded-full transition-all">
                    <Maximize2 size={18} />
                  </button>
                )}

                {images.length > 1 && (
                  <>
                    <button className="modal-prev-btn absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-black/50 text-white p-2.5 sm:p-3 rounded-full hover:bg-black/70 transition-all">
                      <ChevronLeft size={22} />
                    </button>
                    <button className="modal-next-btn absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-black/50 text-white p-2.5 sm:p-3 rounded-full hover:bg-black/70 transition-all">
                      <ChevronRight size={22} />
                    </button>
                    <div className="modal-pagination absolute bottom-6 left-0 right-0 mx-auto z-20 flex justify-center gap-1 w-fit" />
                  </>
                )}
              </div>

              <div className="overflow-y-auto flex-1 min-h-0">
                {images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto px-3 sm:px-6 py-3 border-b border-[color:var(--line)]">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          swiperRef.current?.slideTo(i);
                          setActiveSlide(i);
                        }}
                        className={`relative w-20 h-12 shrink-0 rounded-md overflow-hidden border-2 transition-all ${
                          i === activeSlide ? "border-accent-400 opacity-100" : "border-transparent opacity-50 hover:opacity-80"
                        }`}
                      >
                        <Image src={img.src} alt={img.title} fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="p-5 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <h2 className="text-xl sm:text-3xl font-bold text-zinc-900 dark:text-white" suppressHydrationWarning>
                      {t(`projects.${project.slug}.title`)}
                    </h2>
                    {project.repository && (
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-500 text-white text-xs font-semibold hover:bg-accent-400 transition-colors"
                      >
                        <Github size={15} />
                        Repository
                      </a>
                    )}
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed muted mb-6" suppressHydrationWarning>
                    {t(`projects.${project.slug}.description`)}
                  </p>

                  <div className="mb-6">
                    <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white mb-3 flex items-center gap-2" suppressHydrationWarning>
                      <CheckCircle2 className="text-accent-500" size={20} />
                      {t("projects.features")}
                    </h3>
                    <ul className="space-y-2">
                      {Array.isArray(t(`projects.${project.slug}.features`)) &&
                        (t(`projects.${project.slug}.features`) as string[]).map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm sm:text-base muted">
                            <span className="text-accent-500 mt-1">•</span>
                            <span suppressHydrationWarning>{feature}</span>
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white mb-3">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1.5 rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] text-xs font-medium text-zinc-600 dark:text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {fullscreen && project && (
          <AlbumGallery
            images={images.map((img) => ({
              src: img.src,
              title: img.title,
              description: t(`projects.${project.slug}.description`) as string,
            }))}
            onClose={() => setFullscreen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
