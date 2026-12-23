const items = [
  "C#",
  ".NET",
  "ASP.NET Core",
  "Entity Framework Core",
  "PostgreSQL",
  "Java",
  "Spring Boot",
  "REST APIs",
  "JWT",
  "Docker",
  "MySQL",
  "Node.js",
  "MongoDB",
  "React",
  "Vue.js",
  "Power BI",
];

const Row = () => (
  <div className="flex shrink-0 items-center">
    {items.map((item) => (
      <span key={item} className="flex items-center">
        <span className="marquee-word px-6 text-[44px] font-bold uppercase leading-none tracking-tight md:px-10 md:text-[84px]">
          {item}
        </span>
        <span className="text-[20px] text-[#c9954a] md:text-[32px]">✦</span>
      </span>
    ))}
  </div>
);

/** Infinite tech ticker. Decorative, so hidden from assistive tech. */
const Marquee = () => (
  <div
    aria-hidden="true"
    className="relative z-10 w-full overflow-hidden border-y border-white/10 bg-[#0E1016] py-8 md:py-12"
  >
    <div className="marquee-track">
      <Row />
      <Row />
    </div>
    <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0E1016] to-transparent md:w-48" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0E1016] to-transparent md:w-48" />
  </div>
);

export default Marquee;
