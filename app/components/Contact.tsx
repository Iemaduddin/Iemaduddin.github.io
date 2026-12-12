"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuMail as Mail, LuMapPin as MapPin, LuGithub as Github, LuLinkedin as Linkedin, LuCopy as Copy, LuCheck as Check } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";
import SectionHeading from "./SectionHeading";
import ImageCarousel from "./ImageCarousel";
import { AlbumGallery } from "./Gallery";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const EMAIL = "iemaduddin17@gmail.com";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Bangkalan%2C%20Jawa%20Timur";

export default function Contact() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const contactInfo = [
    { icon: Mail, label: t("contact.email"), value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: MapPin, label: t("contact.location"), value: "Kab. Bangkalan, Jawa Timur", href: MAPS_URL },
  ];

  const screenshots = Array.from({ length: 12 }, (_, index) => ({
    src: `/documentation/exp/${index + 1}.webp`,
    title: t("contact.documentation") as string,
  }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="max-w-7xl mx-auto">
      <SectionHeading title={t("contact.title") as string} subtitle={t("contact.subtitle") as string} />

      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-stretch">
        {/* Left — info + CTA */}
        <motion.div variants={itemVariants} className="space-y-8">
          <div>
            <h3 className="eyebrow mb-4" suppressHydrationWarning>
              {t("contact.info")}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed muted mb-6" suppressHydrationWarning>
              {t("contact.ctaText")}
            </p>

            <div className="space-y-2">
              {contactInfo.map((info, index) => {
                const isEmail = info.href.startsWith("mailto:");
                const content = (
                  <>
                    <span className="shrink-0 rounded-xl border border-accent-500/20 bg-accent-500/10 p-2.5 text-accent-600 dark:text-accent-300 transition-colors group-hover:bg-accent-500/15">
                      <info.icon size={17} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] uppercase tracking-[0.16em] muted" suppressHydrationWarning>
                        {info.label}
                      </span>
                      <span className="block truncate text-sm font-semibold text-zinc-900 dark:text-white" suppressHydrationWarning>
                        {info.value}
                      </span>
                    </span>
                  </>
                );

                const rowClass = "group flex items-center gap-3.5 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-2.5 transition-colors hover:border-accent-400/40";

                if (isEmail) {
                  return (
                    <div key={index} className={rowClass}>
                      <a href={info.href} className="flex min-w-0 flex-1 items-center gap-3.5">
                        {content}
                      </a>
                      <button
                        type="button"
                        onClick={copyEmail}
                        aria-label={copied ? (t("contact.copied") as string) : (t("contact.copyEmail") as string)}
                        title={copied ? (t("contact.copied") as string) : (t("contact.copyEmail") as string)}
                        className="shrink-0 rounded-lg p-2 text-zinc-400 transition-colors hover:bg-accent-500/10 hover:text-accent-500"
                      >
                        {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                      </button>
                    </div>
                  );
                }

                return (
                  <a key={index} href={info.href} target="_blank" rel="noopener noreferrer" className={rowClass}>
                    {content}
                  </a>
                );
              })}
            </div>

            <div className="mt-5 flex gap-2.5">
              <a href="https://github.com/Iemaduddin" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-xl border border-[color:var(--line)] p-2.5 text-zinc-500 dark:text-zinc-400 transition-colors hover:border-accent-400/50 hover:text-accent-500">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com/in/iemaduddin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-xl border border-[color:var(--line)] p-2.5 text-zinc-500 dark:text-zinc-400 transition-colors hover:border-accent-400/50 hover:text-accent-500">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right — documentation slider */}
        <motion.div variants={itemVariants} className="flex min-h-[340px] min-w-0 flex-col">
          <div className="mb-4">
            <h3 className="eyebrow" suppressHydrationWarning>
              {t("contact.documentation")}
            </h3>
          </div>

          <ImageCarousel
            images={screenshots}
            onImageClick={(i) => setOpenIndex(i)}
            priority
            className="min-h-[300px] flex-1 sm:min-h-[400px]"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />

          <AnimatePresence>{openIndex !== null && <AlbumGallery images={screenshots} initialIndex={openIndex} onClose={() => setOpenIndex(null)} />}</AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
