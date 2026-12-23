type SectionHeadingProps = {
  label: string;
  strong: string;
  light?: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "onLight" | "onDark";
  as?: "h1" | "h2";
  className?: string;
};

/** Mono "// label" eyebrow, then a Space Grotesk heading with the second part in blue. */
export function SectionHeading({
  label,
  strong,
  light,
  subtitle,
  align = "left",
  tone = "onDark",
  as: Tag = "h2",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const onLight = tone === "onLight";
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <p
        className={`font-mono text-[0.8rem] tracking-[0.14em] uppercase ${onLight ? "text-[#4A5373]" : "text-muted"}`}
      >
        {"// "}
        {label}
      </p>
      <Tag
        className={`mt-5 font-heading text-4xl leading-[1.05] font-medium tracking-[-0.035em] break-words sm:text-5xl lg:text-[3.75rem] ${
          onLight ? "text-navy" : "text-mist"
        }`}
      >
        {strong}
        {light && <span className={onLight ? "text-ocean-deep" : "text-sky"}> {light}</span>}
      </Tag>
      {subtitle && <p className={`mt-4 ${onLight ? "text-[#4A5373]" : "text-muted"}`}>{subtitle}</p>}
    </div>
  );
}
