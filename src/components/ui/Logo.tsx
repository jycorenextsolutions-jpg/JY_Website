type LogoProps = { tone?: "light" | "dark"; className?: string };

/** Wordmark with "JY" outside an offset square frame, echoing the reference logo. */
export function Logo({ tone = "light", className = "" }: LogoProps) {
  const isLight = tone === "light";
  const word = `font-heading text-lg font-semibold tracking-wide sm:text-xl ${isLight ? "text-white" : "text-navy"}`;
  return (
    <span className={`inline-flex items-start leading-none ${className}`}>
      <span className={`${word} pt-2`}>JY</span>
      <span className="relative ml-1 flex flex-col py-2 pr-3 pl-1.5">
        <span
          aria-hidden
          className={`absolute inset-0 border-2 ${isLight ? "border-sky/90" : "border-ocean"}`}
        />
        <span className={`relative ${word}`}>
          CORE<span className={isLight ? "text-sky" : "text-ocean"}>NEXT</span>
        </span>
        <span
          className={`relative mt-1 text-[0.55rem] font-semibold tracking-[0.42em] ${isLight ? "text-white/80" : "text-muted"}`}
        >
          SOLUTIONS
        </span>
      </span>
    </span>
  );
}
