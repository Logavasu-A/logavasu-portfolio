"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import FlowDiagram from "./FlowDiagram";
import ProcessFlow from "./ProcessFlow";
import type { Diagram } from "../data/projects";

type ArchitectureToggleProps = {
  projectName: string;
  diagram?: Diagram;
  workflow: string[];
  defaultOpen?: boolean;
};

/** Button that shows or hides a project's architecture diagram and workflow. */
const ArchitectureToggle = ({
  projectName,
  diagram,
  workflow,
  defaultOpen = false,
}: ArchitectureToggleProps) => {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const panelId = useId();

  return (
    <div className="mt-8">
      <button
        type="button"
        data-no-blobity
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-[44px] items-center gap-3 rounded-full bg-[#0E1016] px-5 py-2 text-[13px] font-bold text-[#e4ded7] transition duration-300 hover:bg-[#8a5a1f] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E1016]"
      >
        <span>
          {open ? "Hide" : "View"} architecture
          <span className="sr-only"> for {projectName}</span>
        </span>
        <span
          aria-hidden="true"
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          ↓
        </span>
      </button>

      <div id={panelId}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reduce ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {diagram && <FlowDiagram diagram={diagram} />}
              <ProcessFlow steps={workflow} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ArchitectureToggle;
