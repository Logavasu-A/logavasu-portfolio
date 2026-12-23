"use client";
import { useEffect, useState } from "react";

/** Floating button that appears after the hero and scrolls back to the top. */
const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() =>
        document
          .getElementById("home")
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      }
      data-blobity-magnetic="false"
      className={`group fixed bottom-24 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.15] bg-[#07070a]/90 text-[18px] text-[#e4ded7] shadow-2xl backdrop-blur-md transition duration-300 hover:border-[#6ea8ff] hover:bg-[#6ea8ff]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4ded7] sm:right-8 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-0.5"
      >
        ↑
      </span>
    </button>
  );
};

export default BackToTop;
