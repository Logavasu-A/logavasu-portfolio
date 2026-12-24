import AnimatedTitle from "./animations/AnimatedTitle";
import ProjectEntry from "./ProjectEntry";
import Eyebrow from "./effects/Eyebrow";
import Glow from "./effects/Glow";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative z-10 flex w-full flex-col items-center justify-center overflow-hidden bg-[#0E1016] py-20 md:py-28 lg:py-32"
    >
      <Glow className="-left-48 top-20" color="teal" />
      <Glow className="-right-48 top-[60%]" />
      <div className="relative w-[90%] lg:max-w-[1200px]">
        <div className="grid gap-8 pb-12 md:grid-cols-[0.7fr_1.3fr] md:gap-12 md:pb-16">
          <div>
            <Eyebrow n="02">Selected projects</Eyebrow>
          </div>
          <div>
            <AnimatedTitle
              id="projects-title"
              text="APIS BUILT TO RUN THE BUSINESS."
              className="text-[42px] font-bold leading-[0.92] tracking-tighter text-[#e4ded7] sm:text-[50px] md:text-[64px] lg:text-[78px]"
              wordSpace="mr-[0.22em]"
              charSpace="mr-[0.001em]"
            />
            <p className="mt-6 max-w-[760px] text-[17px] font-medium leading-relaxed text-[#b7b8bd] md:text-[20px]">
              Backend-first systems — a multi-branch printing business, a corporate TV dashboard, a garments platform API and a multi-tenant HR platform.
            </p>
          </div>
        </div>

        <ol className="list-none space-y-8 md:space-y-12">
          {projects.map((project, i) => (
            <ProjectEntry
              key={project.id}
              project={project}
              defaultOpen={i === 0}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Projects;
