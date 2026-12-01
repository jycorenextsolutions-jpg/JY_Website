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

/** Small sky-blue label with rule(s), then a bold + light two-weight heading. */
export function SectionHeading({
  label,
  strong,
  light,
  subtitle,
  align = "left",
  tone = "onLight",
  as: Tag = "h2",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const onDark = tone === "onDark";
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <p
        className={`flex items-center gap-3 font-heading text-sm font-semibold tracking-wide uppercase ${onDark ? "text-sky" : "text-ocean"} ${centered ? "justify-center" : ""}`}
      >
        {centered && <span aria-hidden className="h-px w-12 bg-current sm:w-24" />}
        {label}
        <span aria-hidden className="h-px w-12 bg-current sm:w-24" />
      </p>
      <Tag
        className={`mt-2 font-heading text-3xl leading-tight font-extrabold tracking-tight uppercase sm:text-4xl lg:text-[2.6rem] ${onDark ? "text-white" : "text-ink"}`}
      >
        {strong}
        {light && <span className="font-light"> {light}</span>}
      </Tag>
      {subtitle && (
        <p className={`mt-3 ${onDark ? "text-white/75" : "text-muted"}`}>{subtitle}</p>
      )}
    </div>
  );
}
