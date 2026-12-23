import Eyebrow from "./effects/Eyebrow";
import Glow from "./effects/Glow";
import Reveal from "./effects/Reveal";
import SpotlightCard from "./effects/SpotlightCard";

export const skillGroups = [
  {
    title: "Languages",
    items: ["C#", "Java", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    items: [
      "ASP.NET Core",
      "Entity Framework Core",
      "Spring Boot",
      "Spring Security",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "JDBC",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "Vue.js", "Next.js", "Vite", "Tailwind CSS"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Data & BI",
    items: [
      "Power BI",
      "DAX",
      "Power Query",
      "Excel",
      "Data Modeling",
      "Data Visualization",
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Swagger",
      "Docker",
      "Maven",
      "IIS",
      "VS Code",
      "ServiceNow",
    ],
  },
];

const strengths = [
  "Problem Solving",
  "Business Requirement Understanding",
  "Adaptability",
  "Analytical Thinking",
  "Team Collaboration",
  "Continuous Learning",
];

const Skills = () => {
  return (
    <section
      className="relative z-10 flex w-full flex-col items-center justify-center overflow-hidden bg-[#0E1016] py-16 md:py-20 lg:py-20"
      id="skills"
      aria-labelledby="skills-title"
    >
      <Glow className="-left-40 top-10" />
      <Glow className="-right-40 bottom-0" color="teal" />
      <div className="relative w-[90%] text-[#e4ded7] lg:max-w-[1200px]">
        <div className="mb-10 md:mb-16">
          <Eyebrow n="03" className="mb-3">
            Technical skills
          </Eyebrow>
          <h2
            id="skills-title"
            className="text-[44px] font-bold leading-none tracking-tight md:text-[64px] lg:text-[80px]"
          >
            Toolkit
          </h2>
          <p className="mt-5 max-w-[650px] text-[16px] font-medium leading-relaxed text-[#95979D] md:text-[18px]">
            The languages, frameworks, and tools I use to design, build, and
            test backend systems.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:items-start">
          {skillGroups.map((group, i) => {
            // The Backend card is the headline of this portfolio, so it gets the cream treatment.
            const featured = group.title === "Backend";
            return (
              <Reveal
                key={group.title}
                delay={(i % 3) * 0.08}
                className={
                  featured
                    ? "lg:row-span-2 lg:self-stretch"
                    : group.title === "Tools & Platforms"
                    ? "lg:col-span-3"
                    : ""
                }
              >
                <SpotlightCard
                  glow={
                    featured ? "rgba(138,90,31,0.16)" : "rgba(201,149,74,0.14)"
                  }
                  className={`rounded-3xl p-6 transition duration-300 motion-safe:hover:-translate-y-1 ${
                    featured
                      ? "bg-gradient-to-br from-[#f1ece5] to-[#e4ded7] text-[#0E1016] shadow-[0_30px_70px_-35px_rgba(0,0,0,0.9)] ring-1 ring-white/40 lg:h-full lg:p-8"
                      : "border border-white/10 bg-[#212531] hover:border-[#c9954a]/40 hover:bg-[#262b3a]"
                  }`}
                >
                  <div className="relative flex items-center justify-between">
                    <h3
                      className={`text-[22px] ${
                        featured ? "text-[#0E1016] lg:text-[28px]" : "text-[#e4ded7]"
                      }`}
                    >
                      {group.title}
                    </h3>
                    <span
                      className={`text-[11px] font-bold tabular-nums transition ${
                        featured
                          ? "text-[#8a5a1f]"
                          : "text-[#95979D] group-hover:text-[#c9954a]"
                      }`}
                    >
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="relative mt-5 flex list-none flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className={`rounded-full border px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition duration-200 ${
                          featured
                            ? "border-black/[0.15] bg-black/[0.04] text-[#3a3c42] hover:border-[#8a5a1f]/60 hover:bg-[#8a5a1f]/10"
                            : "border-white/10 bg-white/[0.04] text-[#b7b8bd] hover:border-[#c9954a]/40 hover:bg-[#c9954a]/10 hover:text-[#e4ded7]"
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 border-t border-white/[0.15] pt-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#95979D] md:text-[14px]">
            Core strengths
          </p>
          <ul className="mt-6 flex list-none flex-wrap gap-3">
            {strengths.map((s) => (
              <li
                key={s}
                className="rounded-full border border-[#c9954a]/30 bg-[#c9954a]/10 px-4 py-2 text-[13px] font-semibold text-[#e4ded7] transition duration-200 hover:border-[#c9954a]/60 hover:bg-[#c9954a]/20 md:text-[15px]"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
