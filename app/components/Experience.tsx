import AnimatedTitle from "./animations/AnimatedTitle";
import Eyebrow from "./effects/Eyebrow";
import Glow from "./effects/Glow";
import Reveal from "./effects/Reveal";
import SpotlightCard from "./effects/SpotlightCard";

const highlights = [
  "Develop backend services and REST APIs for secure, scalable business software.",
  "Design endpoints with JWT authentication, role-based authorization, validation and structured error handling.",
  "Model relational data and verify behavior with Postman and unit tests.",
];

const technologies = [
  "C#",
  "ASP.NET Core",
  "Java",
  "Spring Boot",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "REST APIs",
  "JWT",
  "Postman",
  "Git",
];

const Experience = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative z-10 flex w-full flex-col items-center justify-center overflow-hidden bg-[#0E1016] py-20 md:py-28 lg:py-32"
    >
      <Glow className="-right-40 top-1/3" />
      <div className="relative w-[90%] lg:max-w-[1200px]">
        <div className="grid gap-8 pb-12 md:grid-cols-[0.7fr_1.3fr] md:gap-12 md:pb-16">
          <Eyebrow n="01">Experience</Eyebrow>
          <AnimatedTitle
            id="experience-title"
            text="WHERE I BUILD TODAY."
            className="text-[42px] font-bold leading-[0.92] tracking-tighter text-[#e4ded7] sm:text-[50px] md:text-[64px] lg:text-[78px]"
            wordSpace="mr-[0.22em]"
            charSpace="mr-[0.001em]"
          />
        </div>

        {/* data-no-blobity: the cursor blob would otherwise swallow this whole card. */}
        <div data-no-blobity>
          <Reveal>
            <SpotlightCard
              glow="rgba(138,90,31,0.14)"
              className="rounded-[28px] bg-gradient-to-br from-[#f1ece5] to-[#e4ded7] p-6 text-[#0E1016] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] ring-1 ring-white/40 md:rounded-[40px] md:p-10 lg:p-14"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#8a5a1f]/60 to-transparent"
              />
              <article
                aria-labelledby="navanala-company"
                className="relative"
              >
                <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
                  <header className="md:pr-6">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#0f766e]/30 bg-[#0f766e]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0f766e]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0f766e]"
                      />
                      Current
                    </span>
                    <p className="mt-5 text-[16px] font-semibold text-[#0E1016] md:text-[18px]">
                      Aug 2026 – Present
                    </p>
                    <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.16em] text-[#5a5c62]">
                      Perundurai, Erode
                    </p>
                  </header>

                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#5a5c62] md:text-[13px]">
                      IT &amp; Digital Solutions
                    </p>
                    <h3
                      id="navanala-company"
                      className="mt-3 text-[34px] font-bold leading-[1.02] tracking-tight text-[#0E1016] sm:text-[42px] lg:text-[52px]"
                    >
                      Software Developer
                    </h3>
                    <p className="mt-4 text-[18px] font-semibold text-[#2b2d33] md:text-[22px]">
                      <a
                        href="https://www.navanalatech.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#8a5a1f] underline underline-offset-4 hover:no-underline"
                      >
                        NavaNala Technologies Private Limited ↗
                      </a>
                    </p>
                    <p className="mt-6 max-w-[780px] text-[17px] font-medium leading-relaxed text-[#2b2d33] md:text-[20px]">
                      I work on the backend for secure, scalable business
                      software at NavaNala Technologies, a company delivering
                      enterprise solutions across API integration, IoT, AI
                      &amp; ML, ERP, and web and mobile development.
                    </p>

                    <ul className="mt-8 grid list-none gap-4">
                      {highlights.map((h) => (
                        <li
                          key={h}
                          className="border-l-2 border-black/[0.15] pl-4 text-[14px] font-medium leading-relaxed text-[#4a4c53] transition duration-300 hover:border-[#8a5a1f] hover:text-[#0E1016] md:text-[15px]"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>

                    <ul
                      aria-label="Technologies"
                      className="mt-7 flex list-none flex-wrap gap-2"
                    >
                      {technologies.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-black/[0.15] bg-black/[0.04] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#3a3c42] transition duration-200 hover:border-[#8a5a1f]/60 hover:bg-[#8a5a1f]/10 md:text-[11px]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;
