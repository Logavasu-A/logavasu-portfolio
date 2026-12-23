"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { monaSans } from "../fonts/monaSans";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { imageAnimation, bodyAnimation } from "./animations/animations";
import AnimatedWords from "./animations/AnimatedWords";
import profile from "../../public/profile.webp";

/** Local time in Erode, shown after mount so server and client markup match. */
const useErodeTime = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const time = useErodeTime();

  // Scroll: the title block drifts down and fades as the hero leaves the screen.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, reduce ? 1 : 0.15]
  );

  // Pointer: normalized -0.5..0.5 for parallax, pixels for the spotlight.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 16 });
  const sy = useSpring(my, { stiffness: 70, damping: 16 });
  const portraitX = useTransform(sx, [-0.5, 0.5], [-22, 22]);
  const portraitY = useTransform(sy, [-0.5, 0.5], [-16, 16]);
  const titleX = useTransform(sx, [-0.5, 0.5], [12, -12]);
  const titleY = useTransform(sy, [-0.5, 0.5], [6, -6]);

  const px = useMotionValue(-600);
  const py = useMotionValue(-600);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${px}px ${py}px, rgba(110,168,255,0.2), transparent 60%)`;

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    px.set(x);
    py.set(y);
    mx.set(x / rect.width - 0.5);
    my.set(y / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    px.set(-600);
    py.set(-600);
  };

  return (
    <motion.section
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative z-10 flex h-[80vh] w-full items-stretch justify-center bg-[url('.//../public/hero.jpg')] bg-cover  bg-center py-0 sm:h-[90vh]  md:h-[100vh]"
      id="home"
      initial="initial"
      animate="animate"
    >
      <motion.div className="absolute left-0 top-0 right-0 bottom-0 h-full w-full bg-[#0E1016] mix-blend-color"></motion.div>

      {/* Cursor spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ background: spotlight }}
      />

      <div className="absolute top-10 flex justify-between sm:w-[90%] lg:max-w-[1440px]">
        <div className="hidden sm:block">
          <motion.p
            className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#e4ded7] md:text-[14px]"
            variants={bodyAnimation}
          >
            Software Developer · NavaNala Technologies
          </motion.p>
        </div>

        <div className="flex items-center gap-6 text-[#e4ded7] sm:gap-8 lg:gap-12">
          {time && (
            <motion.p
              className="hidden items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[#e4ded7]/80 xl:flex"
              variants={bodyAnimation}
              aria-label={`Local time in Erode, ${time}`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#65d6c0]"
              />
              Erode · <span className="tabular-nums">{time}</span> IST
            </motion.p>
          )}
          <a
            href="/Logavasu_A_Resume.pdf"
            download
            aria-label="Download résumé (PDF)"
            className="group relative"
          >
            <motion.p
              className="whitespace-nowrap text-[16px] font-bold text-[#e4ded7] md:text-[16px]"
              variants={bodyAnimation}
            >
              RÉSUMÉ ↓
            </motion.p>
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#e4ded7] transition-transform duration-300 group-hover:scale-x-100" />
          </a>
          <Link
            href="mailto:logavasua@gmail.com"
            aria-label="Send an email"
            className="group relative"
          >
            <motion.p
              className="text-[16px] font-bold text-[#e4ded7] md:text-[16px]"
              variants={bodyAnimation}
            >
              MAIL
            </motion.p>
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#e4ded7] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
          <Link
            href="https://github.com/Logavasu-A"
            target="_blank"
            aria-label="View GitHub Profile"
            className="group relative"
          >
            <motion.p
              className="text-[16px] font-bold text-[#e4ded7] md:text-[16px]"
              variants={bodyAnimation}
            >
              GITHUB
            </motion.p>
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#e4ded7] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/logavasu"
            target="_blank"
            aria-label="View LinkedIn Profile"
            className="group relative"
          >
            <motion.p
              className="text-[16px] font-bold text-[#e4ded7] md:text-[16px]"
              variants={bodyAnimation}
            >
              LN
            </motion.p>
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#e4ded7] transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </div>
      </div>

      <motion.div
        className="-mt-36 flex flex-col items-center justify-center sm:-mt-20 lg:my-40 lg:-mt-2 lg:py-40 "
        style={{ y: scrollY, opacity: scrollOpacity }}
      >
        <div
          className={`relative flex flex-col items-center justify-center ${monaSans.className}   `}
        >
          <motion.div style={reduce ? undefined : { x: titleX, y: titleY }}>
            <AnimatedWords
              // Non-breaking space keeps the initial on the same line as the name.
              title={"LOGAVASU\u00A0A"}
              style="inline-block overflow-hidden pt-1 -mr-4 sm:-mr-5 md:-mr-7 lg:-mr-9 -mb-1 sm:-mb-2 md:-mb-3 lg:-mb-4"
            />
          </motion.div>
          <motion.div
            className="absolute bottom-[-145px] mx-auto sm:bottom-[-100px] md:bottom-[-130px] lg:bottom-[-150px]"
            variants={imageAnimation}
          >
            <motion.div
              style={reduce ? undefined : { x: portraitX, y: portraitY }}
              className="relative"
            >
              {/* Soft halo behind the portrait */}
              <div
                aria-hidden="true"
                className="glow-drift absolute -inset-6 -z-10 rounded-[48px] bg-[#6ea8ff]/25 blur-3xl"
              />
              <Image
                src={profile}
                priority
                alt="Portrait of Logavasu A"
                data-blobity-tooltip="Logavasu A"
                data-blobity-invert="false"
                className=" w-[150px] rounded-[16px] grayscale transition duration-500 hover:grayscale-0 md:w-[200px] md:rounded-[32px] lg:w-[245px]"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <div
        className="absolute bottom-10 flex items-center
      justify-center
      md:bottom-28 lg:w-[90%] lg:max-w-[1440px] lg:justify-between"
      >
        <motion.div
          className="  max-w-[350px] md:max-w-[400px] lg:max-w-[400px]"
          variants={bodyAnimation}
        >
          <p className="z-50 text-center text-[16px] font-medium text-[#e4ded7] md:text-[20px] lg:text-left">
            Backend developer building secure, scalable REST APIs and
            database-driven applications.
          </p>
        </motion.div>

        <motion.div
          className="  hidden max-w-[500px] lg:block lg:max-w-[420px]"
          variants={bodyAnimation}
        >
          <p className="text-right text-[16px] font-semibold text-[#e4ded7] md:text-[20px]">
            Hands-on with C#/.NET, Java/Spring Boot, Node.js, PostgreSQL and
            MongoDB.
          </p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        variants={bodyAnimation}
        className="pointer-events-none absolute inset-x-0 bottom-28 hidden flex-col items-center gap-3 xl:flex"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#e4ded7]/70">
          Scroll
        </span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/20">
          <span className="scroll-cue absolute inset-x-0 top-0 h-4 bg-[#e4ded7]" />
        </span>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
