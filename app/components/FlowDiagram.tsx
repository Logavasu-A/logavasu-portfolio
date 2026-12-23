import type { Diagram } from "../data/projects";

const tones = {
  blue: "#6ea8ff",
  teal: "#65d6c0",
  amber: "#f0b865",
  violet: "#b79cff",
} as const;

type Tone = keyof typeof tones;
type IconName = "screen" | "shield" | "module" | "database" | "log" | "cloud";

const iconPaths: Record<IconName, string> = {
  screen: "M3 5h18v11H3z M8 20h8 M12 16v4",
  shield: "M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z M9 12l2 2 4-4",
  module: "M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9",
  database:
    "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6 M4 12c0 4 16 4 16 0",
  log: "M6 3h9l4 4v14H6z M15 3v4h4 M9 12h7 M9 16h7",
  cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.5 3.5 0 0 1-.5 7z",
};

/** Picks an icon from the node's name, falling back to the tier's usual shape. */
const iconFor = (node: string, tone: Tone): IconName => {
  if (/postgres|mongodb/i.test(node)) return "database";
  if (/audit|log|serilog|history/i.test(node)) return "log";
  if (/external/i.test(node)) return "cloud";
  if (/jwt|auth|permission|rbac|security|helmet/i.test(node)) return "shield";
  if (tone === "blue" && !/controller|middleware/i.test(node)) return "screen";
  if (tone === "violet") return "database";
  return "module";
};

const Icon = ({ name, color }: { name: IconName; color: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6 shrink-0"
  >
    <path d={iconPaths[name]} />
  </svg>
);

const Connector = ({ color, label }: { color: string; label?: string }) => (
  <div aria-hidden="true" className="relative flex h-14 justify-center">
    <div className="flow-line relative h-full w-px">
      <span className="flow-dot flow-dot-y" style={{ background: color }} />
      <span
        className="absolute -bottom-px -left-[4px] h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent"
        style={{ borderTopColor: color }}
      />
    </div>
    {label && (
      <span className="absolute left-[calc(50%+14px)] top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border border-white/10 bg-[#0d0f15] px-2 py-1 font-mono text-[10px] text-[#b7b8bd]">
        {label}
      </span>
    )}
  </div>
);

const columns: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

const FlowDiagram = ({ diagram }: { diagram: Diagram }) => {
  return (
    <figure
      className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0f15] text-[#e4ded7] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.7)]"
      aria-label={`${diagram.title}, request flows from top to bottom`}
    >
      {/* Title bar, like a diagramming tool */}
      <figcaption className="flex items-center gap-3 border-b border-white/10 bg-[#171a23] px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#b7b8bd]">
          {diagram.title}
        </span>
        <span className="ml-auto hidden font-mono text-[10px] text-[#95979D] sm:block">
          request flow ↓
        </span>
      </figcaption>

      <div className="diagram-grid p-4 md:p-6">
        <ol className="list-none">
          {diagram.layers.map((layer, i) => {
            const color = tones[layer.tone];
            return (
              <li key={layer.label} data-no-blobity>
                <div
                  className="rounded-xl border border-dashed p-3 md:p-4"
                  style={{
                    borderColor: `${color}80`,
                    background: `${color}0d`,
                  }}
                >
                  <p
                    className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]"
                    style={{ color }}
                  >
                    <span className="font-mono opacity-70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {layer.label}
                  </p>
                  <ul
                    className={`grid list-none grid-cols-2 gap-2 md:gap-3 ${
                      columns[layer.nodes.length] ?? "md:grid-cols-3"
                    }`}
                  >
                    {layer.nodes.map((node) => (
                      <li
                        key={node}
                        className="flex min-w-0 flex-col items-center justify-center gap-2 break-words rounded-lg border bg-[#1a1e29] px-1.5 py-3 text-center text-[11px] font-semibold leading-snug sm:px-2 sm:text-[12px] shadow-md transition duration-200 hover:-translate-y-0.5"
                        style={{ borderColor: `${color}55` }}
                      >
                        <Icon name={iconFor(node, layer.tone)} color={color} />
                        {node}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < diagram.layers.length - 1 && (
                  <Connector color={color} label={diagram.links?.[i]} />
                )}
              </li>
            );
          })}
        </ol>

        {diagram.note && (
          <p className="mt-4 text-[12px] font-medium leading-relaxed text-[#95979D]">
            {diagram.note}
          </p>
        )}
      </div>
    </figure>
  );
};

export default FlowDiagram;
