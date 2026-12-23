/** Connected flowchart: vertical on small screens, a horizontal pipeline on large ones. */
const ProcessFlow = ({ steps }: { steps: string[] }) => {
  return (
    <div className="mt-8">
      <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a5a1f]">
        Workflow
      </p>
      <ol aria-label="Project workflow" className="flex list-none flex-col lg:flex-row">
        {steps.map((step, index) => {
          const last = index === steps.length - 1;
          return (
            <li
              key={step}
              className="relative flex flex-1 items-start gap-4 pb-6 last:pb-0 lg:flex-col lg:items-center lg:gap-3 lg:pb-0 lg:text-center"
            >
              {!last && (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-5 top-10 w-px bg-[#8a5a1f]/50 lg:bottom-auto lg:left-[calc(50%+26px)] lg:top-5 lg:h-px lg:w-[calc(100%-52px)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-[calc(-50%+24px)] top-[15px] hidden h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-[#8a5a1f] lg:block"
                  />
                </>
              )}
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0d0f15] font-mono text-[13px] font-bold text-[#e8b86d] ring-4 ring-[#8a5a1f]/[0.15]">
                {index + 1}
              </span>
              <span className="pt-2.5 text-[13px] font-semibold leading-snug text-[#0E1016] lg:px-2 lg:pt-0">
                {step}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default ProcessFlow;
