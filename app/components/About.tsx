import AnimatedBody from "./animations/AnimatedBody";
import AnimatedTitle from "./animations/AnimatedTitle";
import Eyebrow from "./effects/Eyebrow";
import Glow from "./effects/Glow";
import Reveal from "./effects/Reveal";
import SpotlightCard from "./effects/SpotlightCard";

const education = [
  {
    degree: "B.E Computer Science Engineering",
    school: "Bannari Amman Institute of Technology, Erode",
    detail: "Anna University · 74%",
    years: "2022 – 2025",
  },
  {
    degree: "Diploma in Electrical and Electronics Engineering",
    school: "Nachimuthu Polytechnic College",
    detail: "Autonomous · 86%",
    years: "2019 – 2022",
  },
  {
    degree: "SSLC",
    school: "Thenmalar Higher Secondary School",
    detail: "State Board · 63%",
    years: "2019",
  },
];

export const certifications = [
  {
    title: "ServiceNow Certified Application Developer",
    issuer: "ServiceNow",
    year: "2024",
  },
  {
    title: "ServiceNow Certified System Administrator",
    issuer: "ServiceNow",
    year: "2024",
  },
  {
    title: "Java Full Stack Development Certification",
    issuer: "Greens Technology, Chennai",
    year: "2025",
  },
  {
    title: "Data Analytics Course",
    issuer: "Anudip Foundation, Coimbatore",
    year: "2026",
  },
];

const About = () => {
  return (
    <section
      className="relative z-10 w-full items-center justify-center overflow-hidden bg-[#0E1016] bg-cover bg-center py-20 md:py-28 lg:py-32"
      id="about"
    >
      <Glow className="-right-48 top-40" />
      <Glow className="-left-48 bottom-20" color="teal" />
      <div className="relative mx-auto flex w-[90%] flex-col items-center justify-center lg:max-w-[1212.8px]">
        <AnimatedTitle
          text={"BUILDING BACKENDS THAT SCALE AND STAY RELIABLE."}
          className={
            "mb-10 text-left text-[40px] font-bold leading-[0.9em] tracking-tighter text-[#e4ded7] sm:text-[45px] md:mb-16 md:text-[60px] lg:text-[80px]"
          }
          wordSpace={"mr-[14px]"}
          charSpace={"mr-[0.001em]"}
        />

        <div className="mx-auto flex w-[100%] flex-col lg:max-w-[1200px] lg:flex-row lg:gap-20">
          <div className="mb-10 flex w-[100%] flex-col gap-4 text-[18px] font-medium leading-relaxed tracking-wide text-[#e4ded7] md:mb-16 md:gap-6 md:text-[20px] md:leading-relaxed lg:mb-16 lg:max-w-[90%] lg:text-[24px]">
            <AnimatedBody
              text={
                "I’m Logavasu A, a backend-focused Software Developer at NavaNala Technologies. I build REST APIs and database-driven applications with C#/.NET, Java/Spring Boot and Node.js, using PostgreSQL, MySQL and MongoDB."
              }
            />
            <AnimatedBody
              text={
                "My work covers authentication, role-based access control, database design, validation, logging and testing."
              }
            />
            <AnimatedBody
              text={
                "I like turning business requirements into reliable systems."
              }
            />
          </div>

          <div className="mb-24 flex w-[100%] flex-col gap-4 text-[18px] font-normal leading-relaxed tracking-wide text-[#e4ded7]/80 sm:mb-32 md:mb-40 md:gap-6 md:text-[16px] md:leading-normal lg:mt-0 lg:mb-16 lg:max-w-[30%] lg:text-[18px]">
            <div className="flex flex-col gap-4 md:gap-3">
              <AnimatedTitle
                text={"Currently"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody
                text={"Software Developer at NavaNala Technologies, Perundurai, Erode."}
              />
            </div>
            <div className="flex flex-col gap-3">
              <AnimatedTitle
                text={"Based in"}
                className={
                  "text-[24px] text-[#e4ded7] md:text-[30px] lg:text-[20px]"
                }
                wordSpace={"mr-[0.25em]"}
                charSpace={"mr-[0.01em]"}
              />
              <AnimatedBody text={"Tirupur, Tamil Nadu, India."} />
            </div>
          </div>
        </div>

        <div className="mt-10 w-full md:mt-16">
          <div className="grid gap-8 border-t border-white/[0.15] pt-10 md:grid-cols-[0.7fr_1.3fr] md:gap-12 md:pt-14">
            <Eyebrow n="04">Education</Eyebrow>
            <ul className="list-none space-y-8">
              {education.map((e, i) => (
                <li
                  key={e.degree}
                  className="group relative border-l border-white/[0.15] pl-6"
                >
                  <Reveal delay={i * 0.1} y={24}>
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full border border-[#c9954a] bg-[#0E1016] transition duration-300 group-hover:bg-[#c9954a]"
                  />
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#c9954a]">
                    {e.years}
                  </p>
                  <h3 className="mt-2 text-[24px] leading-tight text-[#e4ded7] md:text-[30px]">
                    {e.degree}
                  </h3>
                  <p className="mt-2 text-[16px] font-medium text-[#b7b8bd] md:text-[18px]">
                    {e.school}
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-[#95979D]">
                    {e.detail}
                  </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 grid gap-8 border-t border-white/[0.15] pt-10 md:mt-24 md:grid-cols-[0.7fr_1.3fr] md:gap-12 md:pt-14">
            <Eyebrow n="05">Certifications</Eyebrow>
            <ul className="grid list-none gap-5 sm:grid-cols-2">
              {certifications.map((c, i) => (
                <li key={c.title} data-no-blobity>
                  <Reveal delay={(i % 2) * 0.1} y={28}>
                    <SpotlightCard
                      glow="rgba(138,90,31,0.16)"
                      className="h-full rounded-3xl bg-gradient-to-br from-[#f1ece5] to-[#e4ded7] p-6 text-[#0E1016] shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/40 transition duration-300 motion-safe:hover:-translate-y-1"
                    >
                      <p className="relative text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a5a1f]">
                        {c.issuer} · {c.year}
                      </p>
                      <h3 className="relative mt-3 text-[20px] leading-tight text-[#0E1016] md:text-[22px]">
                        {c.title}
                      </h3>
                    </SpotlightCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
