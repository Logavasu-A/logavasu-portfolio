import ArchitectureToggle from "./ArchitectureToggle";
import { diagrams } from "../data/diagrams";
import type { Project } from "../data/projects";
import Reveal from "./effects/Reveal";
import SpotlightCard from "./effects/SpotlightCard";

type ProjectEntryProps = {
  project: Project;
  /** Start with the architecture diagram showing. */
  defaultOpen?: boolean;
};

const ProjectEntry = ({ project, defaultOpen }: ProjectEntryProps) => {
  return (
    // data-no-blobity: the cursor blob would otherwise swallow this whole card.
    <li data-no-blobity>
      <Reveal y={48}>
        <SpotlightCard
          glow="rgba(138,90,31,0.14)"
          className="group/project rounded-[28px] bg-gradient-to-br from-[#f1ece5] to-[#e4ded7] p-6 text-[#0E1016] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] ring-1 ring-white/40 md:rounded-[40px] md:p-10 lg:p-14"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#8a5a1f]/60 to-transparent"
          />
          <article
            aria-labelledby={`${project.id}-title`}
            className="relative"
          >
            <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
              <header className="md:pr-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8a5a1f]">
                    Project {project.number}
                  </span>
                  {project.label && (
                    <span className="inline-flex items-center rounded-full border border-[#8a5a1f]/30 bg-[#8a5a1f]/10 px-3 py-1 text-[12px] font-bold text-[#6f4716]">
                      {project.label}
                    </span>
                  )}
                  {project.current && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#0f766e]/30 bg-[#0f766e]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0f766e]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#0f766e]"
                      />
                      {project.status}
                    </span>
                  )}
                </div>
                <p
                  aria-hidden="true"
                  className="outline-numeral-dark mt-4 hidden text-[120px] font-bold leading-none tracking-tighter transition-all duration-500 group-hover/project:[-webkit-text-stroke-color:#8a5a1f] md:block lg:text-[168px]"
                >
                  {project.number}
                </p>
                {project.role && (
                  <p className="mt-5 text-[16px] font-semibold text-[#0E1016] md:text-[18px]">
                    Role: {project.role}
                  </p>
                )}
              </header>

              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#5a5c62] md:text-[13px]">
                  {project.tagline}
                </p>
                <h3
                  id={`${project.id}-title`}
                  className="mt-3 text-[34px] font-bold leading-[1.02] tracking-tight text-[#0E1016] sm:text-[42px] lg:text-[52px]"
                >
                  {project.name}
                </h3>
                <p className="mt-6 max-w-[780px] text-[17px] font-medium leading-relaxed text-[#2b2d33] md:text-[20px]">
                  {project.summary}
                </p>

                <ul className="mt-8 grid list-none gap-4 md:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="border-l-2 border-black/[0.15] pl-4 text-[14px] font-medium leading-relaxed text-[#4a4c53] transition duration-300 hover:border-[#8a5a1f] hover:text-[#0E1016] md:text-[15px]"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label={`${project.name} technologies`}
                  className="mt-7 flex list-none flex-wrap gap-2"
                >
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-black/[0.15] bg-black/[0.04] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#3a3c42] transition duration-200 hover:border-[#8a5a1f]/60 hover:bg-[#8a5a1f]/10 md:text-[11px]"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>

                <ArchitectureToggle
                  projectName={project.name}
                  diagram={diagrams[project.id]}
                  workflow={project.workflow}
                  defaultOpen={defaultOpen}
                />
              </div>
            </div>
          </article>
        </SpotlightCard>
      </Reveal>
    </li>
  );
};

export default ProjectEntry;
