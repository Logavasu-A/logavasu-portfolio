"use client";
import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar pinned to the top that fills as the page scrolls. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#6ea8ff] via-[#8ce7d5] to-[#e4ded7]"
    />
  );
};

export default ScrollProgress;
