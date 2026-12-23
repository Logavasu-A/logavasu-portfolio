import gsap from "gsap";

/**
 * Plays the short intro (about 2 seconds) and returns the timeline so the caller can clean it up.
 * The hero's entrance delays in animations.tsx and AnimatedWords.tsx are timed to this.
 */
export const preLoaderAnim = () => {
  const tl = gsap.timeline();

  // Skip the intro entirely for people who prefer reduced motion.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return tl.set(".preloader", { display: "none" });
  }

  return tl
    .set(".texts-container", { opacity: 1 })
    // fromTo, not from: React Strict Mode runs this twice in development, and a second
    // from() would read the hidden start position as its end, leaving the words invisible.
    .fromTo(
      ".texts-container span",
      { y: 70, skewY: 10 },
      { y: 0, skewY: 0, duration: 0.5, stagger: 0.3, ease: "power3.out" }
    )
    .to(".preloader", {
      duration: 0.5,
      delay: 0.6,
      height: 0,
      ease: "power3.inOut",
    })
    .set(".preloader", { display: "none" });
};
