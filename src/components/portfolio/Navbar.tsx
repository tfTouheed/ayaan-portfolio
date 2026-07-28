import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
      >
        <div
          className={`w-full max-w-6xl transition-all duration-500 rounded-2xl ${
            scrolled ? "glass-strong px-4 py-3" : "px-6 py-4"
          }`}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 md:flex md:justify-between">
            <a href="#top" data-cursor="hover" className="flex items-center gap-2 min-w-0">
              <div className="h-8 w-8 rounded-lg bg-primary grid place-items-center font-display font-bold text-primary-foreground">A</div>
              <span className="font-display text-lg font-semibold tracking-tight truncate">
                Ayaan Khan
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-1 glass rounded-full px-2 py-1.5">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-cursor="hover"
                  className="group relative rounded-full px-4 py-1.5 text-sm text-muted-foreground hover:text-white transition-colors"
                >
                  {item.label}
                  <span className="absolute left-4 right-4 -bottom-0.5 h-[1px] scale-x-0 bg-primary transition-transform duration-300 origin-left group-hover:scale-x-100" />
                </a>
              ))}
            </nav>

         

            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden shrink-0 h-10 w-10 grid place-items-center rounded-full glass"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute inset-x-0 top-0 h-[2px] bg-white transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute inset-x-0 bottom-0 h-[2px] bg-white transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden glass-strong rounded-2xl p-4 space-y-1"
          >
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-lg font-display hover:bg-white/5"
              >
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary py-3 font-medium">
              Book a call →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
