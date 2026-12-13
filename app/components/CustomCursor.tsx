"use client";
import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function subscribe(callback: () => void) {
  const fineMq = window.matchMedia("(pointer: fine)");
  const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  fineMq.addEventListener("change", callback);
  reduceMq.addEventListener("change", callback);
  return () => {
    fineMq.removeEventListener("change", callback);
    reduceMq.removeEventListener("change", callback);
  };
}

function getSnapshot() {
  return window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerSnapshot() {
  return false;
}

export default function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [hovering, setHovering] = useState(false);
  const trailLayer = useRef<HTMLDivElement>(null);
  const previousPoint = useRef<{ x: number; y: number } | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const outerX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const outerY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    const nodes = Array.from(trailLayer.current?.children ?? []) as HTMLElement[];
    let nodeIndex = 0;
    let lastTrailAt = 0;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const previous = previousPoint.current;
      const now = performance.now();
      if (previous && now - lastTrailAt > 32 && Math.hypot(e.clientX - previous.x, e.clientY - previous.y) > 26) {
        lastTrailAt = now;
        const node = nodes[nodeIndex++ % nodes.length];
        if (node) {
          node.style.left = `${(e.clientX + previous.x) / 2}px`;
          node.style.top = `${(e.clientY + previous.y) / 2}px`;
          node.style.rotate = `${Math.atan2(e.clientY - previous.y, e.clientX - previous.x) * (180 / Math.PI)}deg`;
          node.getAnimations().forEach((animation) => animation.cancel());
          node.animate(
            [
              { opacity: 0.8, transform: "scaleX(1)" },
              { opacity: 0, transform: "scaleX(0.15)" },
            ],
            { duration: 420, easing: "ease-out" },
          );
        }
      }
      previousPoint.current = { x: e.clientX, y: e.clientY };
    };
    const onOver = (e: MouseEvent) => {
      if (e.target instanceof Element) {
        setHovering(!!e.target.closest("a, button, [role='button'], input, textarea, select, label"));
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      previousPoint.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <div ref={trailLayer} aria-hidden className="pointer-events-none fixed inset-0 z-[149] overflow-hidden">
        {Array.from({ length: 6 }, (_, index) => (
          <span
            key={index}
            className="pointer-events-none absolute h-[2px] w-12 origin-right rounded-full bg-gradient-to-l from-accent-300 via-accent-500/70 to-transparent opacity-0 shadow-[0_0_10px_rgba(45,212,191,0.65)]"
          />
        ))}
      </div>
      <motion.div
        aria-hidden
        style={{ x: outerX, y: outerY }}
        animate={{ scale: hovering ? 1.7 : 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="fixed top-0 left-0 z-[150] w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-accent-500/60 pointer-events-none"
      >
        {hovering && <div className="absolute inset-1 rounded-full bg-accent-500/10" />}
      </motion.div>
      <motion.div
        aria-hidden
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 z-[151] w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-accent-600 dark:bg-accent-400 pointer-events-none"
      />
    </>
  );
}
