import type { ReactNode } from "react";

type EyebrowProps = {
  /** Section number, e.g. "01". */
  n?: string;
  children: ReactNode;
  className?: string;
};

/** Small section label: bronze number, rule, then the label. */
const Eyebrow = ({ n, children, className = "" }: EyebrowProps) => (
  <p
    className={`flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.24em] text-[#95979D] md:text-[14px] ${className}`}
  >
    {n && <span className="tabular-nums text-[#c9954a]">{n}</span>}
    <span aria-hidden="true" className="h-px w-8 bg-[#c9954a]/60 md:w-12" />
    {children}
  </p>
);

export default Eyebrow;
