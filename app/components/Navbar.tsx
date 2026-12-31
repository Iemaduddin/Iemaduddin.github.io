"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeContext } from "./Providers";
import { useLanguage } from "../contexts/LanguageContext";
import { LuMoon as Moon, LuSun as Sun, LuMenu as Menu, LuX as X, LuLanguages as Languages, LuArrowUpRight as ArrowUpRight } from "react-icons/lu";
import { scrollToSection as lenisScrollToSection } from "../lib/lenis";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = React.useContext(ThemeContext);
  const { locale, t } = useLanguage();
  const otherLocale = locale === "en" ? "id" : "en";
  const languageHref = `/${otherLocale}/${activeSection && activeSection !== "home" ? `#${activeSection}` : ""}`;

  const navItems = [
    { name: t("nav.home"), href: "#home" },
    { name: t("nav.about"), href: "#about" },
    { name: t("nav.work"), href: "#work" },
    { name: t("nav.projects"), href: "#projects" },
    { name: t("nav.education"), href: "#education" },
    { name: t("nav.org"), href: "#org" },
    { name: t("nav.certificates"), href: "#certificates" },
  ];

  useEffect(() => {
    const sectionIds = ["home", "about", "work", "projects", "education", "org", "certificates", "contact"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = "home";
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => lenisScrollToSection(href, 80), 100);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[color:var(--background)] backdrop-blur-xl border-b border-[color:var(--line)]" : "bg-transparent border-b border-transparent"
        }`}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-[72px]">
            <button onClick={() => scrollToSection("#home")} className="shrink-0 group" aria-label="Beranda">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-white transition-colors group-hover:text-accent-600 dark:group-hover:text-accent-300">
                Didin<span className="text-accent-500 dark:text-accent-400">.</span>
              </span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-0.5 rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-1.5 py-1.5 backdrop-blur-md xl:gap-1 xl:px-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <button
                    key={item.name as string}
                    onClick={() => scrollToSection(item.href)}
                    className={`relative px-2 py-1.5 text-[12px] font-medium rounded-full transition-colors xl:px-3.5 xl:text-[13px] ${
                      isActive ? "text-accent-700 dark:text-accent-300" : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {isActive && <span className="absolute inset-0 rounded-full bg-accent-500/10 dark:bg-accent-400/10" aria-hidden />}
                    <span className="relative" suppressHydrationWarning>
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
              <Link
                href={languageHref}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full border border-[color:var(--line)] text-zinc-600 dark:text-zinc-300 hover:text-accent-600 dark:hover:text-accent-300 hover:border-accent-400/40 transition-colors xl:px-3"
                title={otherLocale === "en" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
                aria-label={otherLocale === "en" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
              >
                <Languages size={15} />
                <span className="text-[11px] font-semibold uppercase tracking-wide">{otherLocale}</span>
              </Link>
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2.5 rounded-full border border-[color:var(--line)] text-zinc-600 dark:text-zinc-300 hover:text-accent-600 dark:hover:text-accent-300 hover:border-accent-400/40 transition-colors"
              >
                {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
              </button>
              <button
                onClick={() => scrollToSection("#contact")}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-accent-500 text-white text-[12px] font-semibold hover:bg-accent-400 transition-colors shadow-glow-sm xl:px-4 xl:text-[13px]"
              >
                <span suppressHydrationWarning>{t("jumbotron.getInTouch")}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-1.5">
              <Link href={languageHref} aria-label={otherLocale === "en" ? "Switch to English" : "Ganti ke Bahasa Indonesia"} className="p-2 rounded-lg border border-[color:var(--line)] text-zinc-600 dark:text-zinc-300">
                <span className="text-[10px] font-bold uppercase">{otherLocale}</span>
              </Link>
              <button onClick={toggleTheme} aria-label="Toggle theme" className="p-2 rounded-lg border border-[color:var(--line)] text-zinc-600 dark:text-zinc-300">
                {theme === "light" ? <Moon size={17} /> : <Sun size={17} />}
              </button>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Menu" className="p-2 rounded-lg border border-[color:var(--line)] text-zinc-600 dark:text-zinc-300">
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              key="menu-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="lg:hidden fixed top-0 right-0 bottom-0 z-[56] w-72 max-w-[85vw] bg-[color:var(--background)] border-l border-[color:var(--line)] shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-[color:var(--line)]">
                <span className="font-display text-lg font-bold text-zinc-900 dark:text-white" suppressHydrationWarning>
                  {t("nav.menu")}
                </span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 rounded-lg border border-[color:var(--line)] text-zinc-600 dark:text-zinc-300" aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-3">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.href.slice(1);
                  return (
                    <motion.button
                      key={item.name as string}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + index * 0.05, duration: 0.3 }}
                      onClick={() => scrollToSection(item.href)}
                      className={`flex items-center gap-3 w-full text-left px-5 py-3.5 text-base font-medium transition-colors ${
                        isActive ? "text-accent-600 dark:text-accent-300 bg-accent-500/5" : "text-zinc-700 dark:text-zinc-300 hover:bg-[color:var(--surface)]"
                      }`}
                    >
                      <span className="text-[10px] font-mono text-accent-600/60 dark:text-accent-400/60">{String(index + 1).padStart(2, "0")}</span>
                      <span suppressHydrationWarning>{item.name}</span>
                    </motion.button>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-[color:var(--line)]">
                <button
                  onClick={() => scrollToSection("#contact")}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent-500 text-white text-sm font-semibold"
                >
                  <span suppressHydrationWarning>{t("jumbotron.getInTouch")}</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
