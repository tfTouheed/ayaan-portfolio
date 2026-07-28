import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 12 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(() => {
          setShow(false);
          setTimeout(onDone, 700);
        }, 350);
      }
      setProgress(Math.min(100, Math.round(p)));
    }, 90);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute inset-0 ambient-red" style={{ ["--x" as string]: "50%", ["--y" as string]: "50%" }} />

          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center gap-8"
          >
            <div className="relative">
              <div className="text-6xl md:text-8xl font-display font-bold tracking-tighter text-gradient">
                AYAAN<span className="text-gradient-red">.</span>
              </div>
              <motion.div
                className="absolute -inset-6 rounded-full blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(255,45,45,.4), transparent 70%)" }}
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            <div className="w-[280px] md:w-[380px] space-y-3">
              <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-gradient-to-r from-white via-primary to-primary"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.2 }}
                />
              </div>
              <div className="flex justify-between text-[11px] uppercase tracking-[0.25em] text-muted-foreground font-mono">
                <span>Assembling experience</span>
                <span className="tabular-nums text-white">{progress.toString().padStart(3, "0")}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
