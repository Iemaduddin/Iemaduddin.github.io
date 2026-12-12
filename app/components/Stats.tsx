"use client";
import React from "react";
import { motion } from "framer-motion";
import { LuCalendarRange as CalendarRange, LuFolderGit2 as FolderGit2, LuAward as Award, LuGraduationCap as GraduationCap } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";
import { projectsData } from "./Project/Project-Data";

const stats = [
  { value: "3+", key: "stats.years", icon: CalendarRange },
  { value: `${projectsData.length}+`, key: "stats.projects", icon: FolderGit2 },
  { value: "10+", key: "stats.certificates", icon: Award },
  { value: "3.86", key: "stats.gpa", icon: GraduationCap },
];

export default function Stats() {
  const { t } = useLanguage();

  return (
    <section className="relative border-y border-[color:var(--line)] bg-[color:var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[color:var(--line)]"
        >
          {stats.map((stat) => (
            <div
              key={stat.key}
              className="group flex items-center gap-4 px-5 py-8 sm:px-8 sm:py-10 transition-colors hover:bg-accent-500/[0.04]"
              suppressHydrationWarning
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent-500/20 bg-accent-500/10 text-accent-600 transition-colors group-hover:bg-accent-500/15 dark:text-accent-300">
                <stat.icon size={20} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="font-display text-3xl sm:text-4xl font-bold leading-none text-gradient">{stat.value}</span>
                <span className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] muted font-medium leading-snug" suppressHydrationWarning>
                  {t(stat.key)}
                </span>
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
