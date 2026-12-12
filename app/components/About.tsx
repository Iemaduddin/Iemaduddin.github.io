"use client";
import React from "react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { SiLaravel, SiNextdotjs, SiReact, SiTypescript, SiTailwindcss, SiNodedotjs, SiExpress, SiAdonisjs, SiPhp, SiPython, SiPostgresql, SiMysql, SiPrisma, SiDocker, SiGit, SiGithub, SiRedis, SiLinux } from "react-icons/si";
import { useLanguage } from "../contexts/LanguageContext";
import SectionHeading from "./SectionHeading";

interface Technology {
  name: string;
  icon: IconType;
  label: string;
  color: string;
}

const technologies: Technology[] = [
  { name: "Laravel", icon: SiLaravel, label: "PHP Framework", color: "text-[#FF2D20]" },
  { name: "Next.js", icon: SiNextdotjs, label: "React Framework", color: "text-zinc-900 dark:text-white" },
  { name: "React", icon: SiReact, label: "Frontend Library", color: "text-[#61DAFB]" },
  { name: "TypeScript", icon: SiTypescript, label: "Typed JavaScript", color: "text-[#3178C6]" },
  { name: "Tailwind CSS", icon: SiTailwindcss, label: "CSS Framework", color: "text-[#06B6D4]" },
  { name: "Node.js", icon: SiNodedotjs, label: "JS Runtime", color: "text-[#5FA04E]" },
  { name: "Express.js", icon: SiExpress, label: "Backend Framework", color: "text-zinc-900 dark:text-white" },
  { name: "Adonis.js", icon: SiAdonisjs, label: "Node.js Framework", color: "text-[#5A45FF]" },
  { name: "PHP", icon: SiPhp, label: "Backend Language", color: "text-[#777BB4]" },
  { name: "Python", icon: SiPython, label: "Programming Language", color: "text-[#3776AB]" },
  { name: "PostgreSQL", icon: SiPostgresql, label: "Database", color: "text-[#4169E1]" },
  { name: "MySQL", icon: SiMysql, label: "Database", color: "text-[#4479A1]" },
  { name: "Prisma", icon: SiPrisma, label: "ORM", color: "text-zinc-900 dark:text-white" },
  { name: "Docker", icon: SiDocker, label: "Containerization", color: "text-[#2496ED]" },
  { name: "Git", icon: SiGit, label: "Version Control", color: "text-[#F05032]" },
  { name: "GitHub", icon: SiGithub, label: "Collaboration", color: "text-zinc-900 dark:text-white" },
  { name: "Redis", icon: SiRedis, label: "Cache & Queue", color: "text-[#DC382D]" },
  { name: "Linux", icon: SiLinux, label: "Server & Deployment", color: "text-[#FCC624]" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function About() {
  const { t } = useLanguage();
  const skillsData = t("about.skills") as string[];

  return (
    <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="max-w-7xl mx-auto">
      <SectionHeading title={t("about.title") as string} subtitle={t("about.subtitle") as string} />

      <div className="max-w-3xl mx-auto text-center">
        <motion.p variants={itemVariants} className="text-sm sm:text-base leading-relaxed muted" suppressHydrationWarning>
          {t("about.description")}
        </motion.p>

        <motion.div variants={itemVariants} className="mt-7 flex flex-wrap justify-center gap-2" suppressHydrationWarning>
          {skillsData.map((skill, index) => (
            <span
              key={index}
              className="px-3.5 py-1.5 rounded-full border border-accent-500/20 bg-accent-500/5 text-xs sm:text-sm font-medium text-accent-700 dark:text-accent-300 transition-colors hover:border-accent-400/50 hover:bg-accent-500/10"
              suppressHydrationWarning
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="mt-16 sm:mt-20">
        <div className="text-center mb-8 sm:mb-10">
          <p className="eyebrow justify-center mb-2" suppressHydrationWarning>
            {t("about.techEyebrow")}
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white" suppressHydrationWarning>
            {t("about.techTitle")}
          </h3>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4" suppressHydrationWarning>
          {technologies.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className="group flex items-center gap-2.5 sm:gap-3.5 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] p-3 sm:p-4 card-hover"
              >
                <span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--surface-muted)] border border-[color:var(--line)]">
                  <Icon size={18} className={`${tech.color} transition-transform duration-300 group-hover:scale-110`} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white truncate">{tech.name}</span>
                  <span className="block text-[10px] sm:text-[11px] muted truncate">{tech.label}</span>
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
