"use client";
import React, { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LuX as X, LuExternalLink as ExternalLink, LuDownload as Download } from "react-icons/lu";
import { useLanguage } from "../contexts/LanguageContext";

const emptySubscribe = () => () => {};

export default function CvPreview({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white" suppressHydrationWarning>
                  {t("about.cvTitle")}
                </p>
                <p className="text-[11px] text-zinc-400" suppressHydrationWarning>
                  {t("about.cvHint")}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href="/cv.pdf"
                  download
                  className="hidden items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-accent-400/50 hover:text-accent-300 sm:inline-flex"
                  aria-label="Download CV"
                >
                  <Download size={14} />
                  <span>PDF</span>
                </a>
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-accent-400/50 hover:text-accent-300"
                  aria-label="Open CV in new tab"
                >
                  <ExternalLink size={14} />
                  <span className="hidden sm:inline">New tab</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="rounded-lg border border-white/10 p-2 text-zinc-300 transition-colors hover:border-accent-400/50 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-zinc-900">
              <iframe src="/cv.pdf#toolbar=1&view=FitH" title="CV Iemaduddin" className="h-full w-full" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
