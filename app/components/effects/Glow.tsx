type GlowProps = {
  className?: string;
  color?: "blue" | "teal";
};

/**
 * Decorative blurred orb that drifts slowly. Place inside an `overflow-hidden` section.
 * Hidden below `md`: large blurred layers are costly to repaint on low-end phones.
 */
const Glow = ({ className = "", color = "blue" }: GlowProps) => (
  <div
    aria-hidden="true"
    className={`glow-drift pointer-events-none absolute hidden h-[420px] w-[420px] rounded-full blur-[120px] md:block md:h-[560px] md:w-[560px] ${
      color === "blue" ? "bg-[#6ea8ff]/[0.12]" : "bg-[#65d6c0]/[0.09]"
    } ${className}`}
  />
);

export default Glow;
