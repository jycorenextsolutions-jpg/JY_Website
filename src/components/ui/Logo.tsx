/* eslint-disable @next/next/no-img-element */

type LogoProps = {
  /** Show the "Strong foundation · Next-level solutions" tagline under the wordmark. */
  showTagline?: boolean;
  /** Larger lockup used in the header. */
  size?: "md" | "lg";
  className?: string;
};

/**
 * JYCoreNext brand lockup (same logo images as the blue design).
 * The tagline is an SVG text stretched to exactly the wordmark's width.
 */
export function Logo({ showTagline = false, size = "md", className = "" }: LogoProps) {
  const lg = size === "lg";

  return (
    <span className={`inline-flex items-center gap-3 sm:gap-3.5 ${className}`}>
      <img
        src="/brand/mark-light.png"
        alt=""
        width={236}
        height={240}
        className={`w-auto shrink-0 ${lg ? "h-10 sm:h-[52px]" : "h-10 sm:h-11"}`}
      />
      <span className={`flex flex-col gap-[7px] ${lg ? "w-[176px] sm:w-[232px]" : "w-[176px] sm:w-[200px]"}`}>
        <img
          src="/brand/wordmark-light.png"
          alt="JYCoreNext"
          width={869}
          height={120}
          className="block h-auto w-full"
        />
        {showTagline && (
          <svg viewBox="0 0 232 11" role="img" aria-label="Strong foundation · Next-level solutions" className="block h-auto w-full">
            <text
              x="0"
              y="9"
              textLength="232"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="var(--font-jetbrains-mono), monospace"
              fontSize="9.5"
              fontWeight="500"
              fill="#97A3B7"
            >
              STRONG FOUNDATION · NEXT-LEVEL SOLUTIONS
            </text>
          </svg>
        )}
      </span>
    </span>
  );
}
