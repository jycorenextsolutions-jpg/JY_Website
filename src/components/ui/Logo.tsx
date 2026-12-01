import { logoPaths } from "./logo-paths";

type LogoProps = {
  /** "light" = white + sky for dark backgrounds, "dark" = navy + ocean for light backgrounds. */
  tone?: "light" | "dark";
  /** Show the "Strong foundation · Next-level solutions" tagline under the wordmark. */
  showTagline?: boolean;
  className?: string;
};

/**
 * JYCoreNext brand lockup as inline SVG, so colours follow the site theme.
 * To recolour, change the fill-* classes below (they map to the theme tokens in globals.css).
 */
export function Logo({ tone = "light", showTagline = false, className = "" }: LogoProps) {
  const isLight = tone === "light";
  const primary = isLight ? "fill-white" : "fill-navy";
  const accent = isLight ? "fill-sky" : "fill-ocean";
  const { mark, wordmark } = logoPaths;

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <svg viewBox={`0 0 ${mark.w} ${mark.h}`} aria-hidden className="h-9 w-auto shrink-0 sm:h-11">
        <path className={primary} d={mark.primary} />
        <path className={accent} d={mark.accent} />
      </svg>
      <span className="flex flex-col items-start">
        <svg viewBox={`0 0 ${wordmark.w} ${wordmark.h}`} role="img" aria-label="JYCoreNext" className="h-5 w-auto sm:h-6">
          <path className={primary} d={wordmark.primary} />
          <path className={accent} d={wordmark.accent} />
        </svg>
        {showTagline && (
          <span
            className={`mt-1.5 text-[0.5rem] font-medium tracking-[0.18em] whitespace-nowrap uppercase sm:text-[0.55rem] ${
              isLight ? "text-white/80" : "text-navy/80"
            }`}
          >
            Strong foundation · Next-level solutions
          </span>
        )}
      </span>
    </span>
  );
}
