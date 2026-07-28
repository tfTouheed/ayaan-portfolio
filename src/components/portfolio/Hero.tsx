import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import heroVideo from "@/assets/ayan-hero.mp4";


function SplitReveal({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={`inline-block ${className}`}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ delay: delay + i * 0.07, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero({ ready = true }: { ready?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Start muted so browsers allow autoplay from page load.
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const p = video.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        const resume = () => {
          video.play().finally(() => {
            window.removeEventListener("pointerdown", resume);
            window.removeEventListener("keydown", resume);
          });
        };
        window.addEventListener("pointerdown", resume, { once: true });
        window.addEventListener("keydown", resume, { once: true });
      });
    }
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    if (!next) {
      video.play().catch(() => {});
    }
    setMuted(next);
  };

  return (
    <section ref={ref} id="top" className="relative min-h-[100dvh] pt-28 md:pt-32 pb-16 overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 800px at 20% 10%, rgba(255,45,45,0.14), transparent 60%), radial-gradient(900px 700px at 90% 80%, rgba(255,45,45,0.10), transparent 60%)",
        }}
      />
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-3 rounded-full glass px-4 py-2 text-xs uppercase tracking-widest text-muted-foreground"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary pulse-dot" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available for Q3 · 2 slots left
            </motion.div>

            <h1 className="font-display text-[clamp(2.75rem,7vw,6.75rem)] leading-[0.95] font-bold tracking-[-0.03em]">
              <SplitReveal text="Building" className="text-gradient" delay={0.6} />
              <br />
              <SplitReveal text="Digital Products" className="text-gradient" delay={0.75} />
              <br />
              <span className="italic font-light text-white/70">
                <SplitReveal text="that" delay={0.95} />
              </span>{" "}
              <SplitReveal text="Convert," className="text-gradient-red" delay={1.05} />
              <br />
              <SplitReveal text="Scale & Impress." delay={1.2} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="max-w-xl text-lg text-muted-foreground leading-relaxed"
            >
              I'm <span className="text-white font-medium">Ayaan</span> — a full-stack engineer & product designer
              partnering with founders and teams from London to Tokyo to ship
              premium web experiences that move real business metrics.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.65, duration: 0.8 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a href="#work" data-cursor="hover" className="btn-magnetic group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black hover:bg-white/90">
                View my work
                <span className="inline-block h-8 w-8 -mr-2 rounded-full bg-black grid place-items-center transition-transform group-hover:rotate-45">
                  <span className="text-white">↗</span>
                </span>
              </a>
              <a href="#contact" data-cursor="hover" className="btn-magnetic group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium hover:border-white/60 hover:bg-white/5">
                Book a call
              </a>
              <a href="#" data-cursor="hover" className="btn-magnetic inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm text-muted-foreground hover:text-white">
                ⇩ Download resume
              </a>
            </motion.div>

            {/* mini stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.85, duration: 1 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10"
            >
              {[
                ["50+", "Projects"],
                ["25+", "Clients"],
                ["4+", "Years"],
                ["99%", "Satisfaction"],
              ].map(([n, l]) => (
                <div key={l}>
                  <div className="font-display text-3xl md:text-4xl font-semibold tracking-tight">{n}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — portrait with floating cards */}
          <div className="lg:col-span-5 relative">
            <motion.div
              style={{
                transform: `perspective(1200px) rotateX(${mouse.y * -3}deg) rotateY(${mouse.x * 4}deg)`,
              }}
              className="relative aspect-[3/4] w-full max-w-md mx-auto"
            >
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/40 via-transparent to-white/10 blur-2xl opacity-70" />
              <div className="relative h-full w-full rounded-[1.75rem] overflow-hidden border border-white/10">
                <video
                  ref={videoRef}
                  src={heroVideo}
                  loop
                  playsInline
                  autoPlay
                  muted
                  preload="auto"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={toggleSound}
                  data-cursor="hover"
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="absolute bottom-4 right-4 z-10 h-11 w-11 grid place-items-center rounded-full glass-strong text-white hover:bg-white/10 transition"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>



              {/* Floating cards */}
              <motion.div
                className="absolute -left-6 top-16 glass-strong rounded-2xl p-3 pr-4 flex items-center gap-3 shadow-2xl float-slow"
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
              >
                <div className="h-9 w-9 rounded-lg bg-primary/20 grid place-items-center text-primary text-lg">◆</div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Latest ship</div>
                  <div className="text-sm font-medium">Northwind · v2.0</div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-8 top-40 glass-strong rounded-2xl p-3 shadow-2xl w-56 float-slower"
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.8 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary/40" />
                  <div>
                    <div className="text-sm font-medium leading-none">Elena Marchetti</div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">CTO · Lumen Labs</div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-snug">
                  "Ayaan shipped in 6 weeks what took our team 6 months. Rare."
                </p>
                <div className="text-xs text-primary mt-2">★★★★★</div>
              </motion.div>

              <motion.div
                className="absolute -left-10 bottom-20 glass-strong rounded-2xl p-3 shadow-2xl float-slow"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
              >
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">GitHub · today</div>
                <div className="flex gap-1 mt-2">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-3 w-3 rounded-sm"
                      style={{ background: `rgba(255,45,45,${Math.random() * 0.9 + 0.1})` }}
                    />
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="absolute right-2 bottom-8 glass-strong rounded-full py-2 px-3 flex items-center gap-2 text-xs shadow-2xl float-slower"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for work
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        <span>Scroll</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  );
}
