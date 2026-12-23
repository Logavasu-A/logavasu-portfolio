"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects } from "../../data/projects";
import { skillGroups } from "../Skills";
import { certifications } from "../About";

const CountUp = ({ to }: { to: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
};

const stats = [
  { value: projects.length, label: "Backend projects" },
  {
    value: skillGroups.reduce((sum, g) => sum + g.items.length, 0),
    label: "Technologies",
  },
  { value: certifications.length, label: "Certifications" },
  { value: skillGroups.length, label: "Skill domains" },
];

/** Count-up numbers computed from the portfolio's own data, so they never drift. */
const StatsStrip = () => (
  <section
    aria-label="At a glance"
    className="relative z-10 flex w-full justify-center bg-[#0E1016] py-14 md:py-20"
  >
    <dl className="grid w-[90%] grid-cols-2 gap-y-10 lg:max-w-[1200px] lg:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`px-2 before:mb-5 before:block before:h-[2px] before:w-10 before:bg-[#c9954a] before:content-[''] md:px-6 ${i > 0 ? "lg:border-l lg:border-white/[0.15]" : ""}`}
        >
          <dd className="bg-gradient-to-b from-[#e4ded7] to-[#e4ded7]/40 bg-clip-text text-[56px] font-bold leading-none tracking-tighter text-transparent md:text-[88px]">
            <CountUp to={s.value} />
          </dd>
          <dt className="mt-3 text-[12px] font-bold uppercase tracking-[0.2em] text-[#95979D] md:text-[13px]">
            {s.label}
          </dt>
        </div>
      ))}
    </dl>
  </section>
);

export default StatsStrip;
