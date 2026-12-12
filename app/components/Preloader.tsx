"use client";
import React, { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE_KEY = "portfolio-preloader-done";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== "1" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
}

function getServerSnapshot() {
  return false;
}

function completeIntro() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {}
  listeners.forEach((listener) => listener());
}

export default function Preloader() {
  const show = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => new Date().getFullYear());

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(completeIntro, 2000);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="portfolio-intro"
          initial={{ y: 0 }}
          exit={{ y: "-105%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 bg-ink-950"
          aria-hidden
        >
          <div className="text-center">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.4em] text-accent-400">
              Portfolio / {year ?? ""}
            </p>
            <h1 className="font-display text-5xl font-extrabold tracking-[-0.06em] text-white sm:text-7xl">
              DIDIN<span className="text-accent-400">.</span>
            </h1>
            <p className="mt-3 text-xs tracking-[0.22em] text-zinc-400 sm:text-sm">
              IEMADUDDIN · FULL-STACK DEVELOPER
            </p>
          </div>

          <div className="h-px w-40 overflow-hidden bg-white/10 sm:w-56">
            <motion.div
              className="h-full origin-left bg-accent-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2, ease: "linear" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
