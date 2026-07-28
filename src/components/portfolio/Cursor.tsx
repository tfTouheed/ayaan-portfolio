import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [variant, setVariant] = useState<"default" | "hover" | "view">("default");
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const el = t.closest<HTMLElement>("[data-cursor]");
      if (el) {
        const kind = el.dataset.cursor as "hover" | "view";
        setVariant(kind || "hover");
        setLabel(el.dataset.cursorLabel || "");
      } else {
        setVariant("default");
        setLabel("");
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  const size = variant === "view" ? 88 : variant === "hover" ? 52 : 14;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference hidden md:block"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: size,
            height: size,
            backgroundColor: variant === "default" ? "#ffffff" : "#ff2d2d",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="rounded-full flex items-center justify-center text-[10px] font-semibold uppercase tracking-widest text-white"
        >
          {variant === "view" && label}
        </motion.div>
      </motion.div>
    </>
  );
}
