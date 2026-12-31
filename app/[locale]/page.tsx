"use client";

import Navbar from "../components/Navbar";
import Jumbotron from "../components/Jumbotron";
import Stats from "../components/Stats";
import About from "../components/About";
import Education from "../components/Education";
import ExperienceOrg from "../components/ExperienceOrg";
import ExperienceWork from "../components/ExperienceWork";
import Certification from "../components/Certification";
import Projects from "../components/Project/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import Preloader from "../components/Preloader";
import SmoothScroll from "../components/SmoothScroll";
import CustomCursor from "../components/CustomCursor";
import ScrollProgressBar from "../components/ScrollProgressBar";

const sectionShell = "relative py-20 md:py-28";
const container = "mx-auto max-w-7xl px-4 sm:px-6";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Preloader />
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar />
      <Jumbotron />

      <Stats />

      <section id="about" className={sectionShell}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full glow-orb blur-3xl opacity-60" />
        </div>
        <div className={`${container} relative`}>
          <About />
        </div>
      </section>

      <section id="work" className={`${sectionShell} border-y border-[color:var(--line)] bg-[color:var(--surface)]`}>
        <div className={container}>
          <ExperienceWork />
        </div>
      </section>

      <section id="projects" className={sectionShell}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute inset-0 grid-backdrop opacity-30 dark:opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div className="absolute left-0 top-1/3 h-96 w-96 rounded-full bg-accent-500/5 blur-3xl" />
        </div>
        <div className={`${container} relative`}>
          <Projects />
        </div>
      </section>

      <section id="education" className={`${sectionShell} border-y border-[color:var(--line)] bg-[color:var(--surface)]`}>
        <div className={container}>
          <Education />
        </div>
      </section>

      <section id="org" className={sectionShell}>
        <div className={container}>
          <ExperienceOrg />
        </div>
      </section>

      <section id="certificates" className={`${sectionShell} border-y border-[color:var(--line)] bg-[color:var(--surface)]`}>
        <div className={container}>
          <Certification />
        </div>
      </section>

      <section id="contact" className={sectionShell}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full glow-orb blur-3xl opacity-60" />
        </div>
        <div className={`${container} relative`}>
          <Contact />
        </div>
      </section>

      <Footer />
      <BackToTop />
    </main>
  );
}
