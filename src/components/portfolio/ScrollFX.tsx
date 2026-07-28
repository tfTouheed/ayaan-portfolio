import { useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Global scroll-linked effects that make every section feel connected:
 * - Top progress bar tied to page scroll
 * - Vertical "spine" line down the middle that fills as you scroll
 * - Reveal + parallax on every <section> as it enters the viewport
 * - Subtle scale/opacity transition that hands off between sections
 */
export function ScrollFX() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section")) as HTMLElement[];
    sections.forEach((s, i) => {
      s.classList.add("fx-section");
      s.style.setProperty("--fx-i", String(i));
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            el.classList.add("fx-in");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    sections.forEach((s) => io.observe(s));

    // Parallax + connected scale hand-off between sections
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        sections.forEach((s) => {
          const r = s.getBoundingClientRect();
          const center = r.top + r.height / 2;
          const dist = (center - vh / 2) / vh; // -1..1 near viewport center
          const clamped = Math.max(-1.2, Math.min(1.2, dist));
          // subtle parallax + scale so sections visually "pass" into each other
          s.style.setProperty("--fx-y", `${clamped * -18}px`);
          s.style.setProperty("--fx-s", `${1 - Math.min(0.04, Math.abs(clamped) * 0.04)}`);
          s.style.setProperty("--fx-o", `${1 - Math.min(0.35, Math.abs(clamped) * 0.35)}`);
        });
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[100] h-[2px] origin-left bg-primary"
      />
      {/* Connecting vertical spine */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-1/2 top-0 z-[1] hidden h-screen w-px -translate-x-1/2 md:block"
      >
        <div className="relative h-full w-full bg-gradient-to-b from-transparent via-white/5 to-transparent">
          <motion.div
            style={{ height: spineHeight }}
            className="absolute left-0 top-0 w-full bg-gradient-to-b from-primary/0 via-primary to-primary/0"
          />
        </div>
      </div>
    </>
  );
}
