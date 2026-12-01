import Image from "next/image";

type LogoProps = {
  /** "light" = white text for dark backgrounds, "dark" = navy text for light backgrounds. */
  tone?: "light" | "dark";
  /** Show the "Strong foundation · Next-level solutions" tagline under the wordmark. */
  showTagline?: boolean;
  className?: string;
};

/** JYCoreNext brand lockup: icon mark + wordmark (+ optional tagline). */
export function Logo({ tone = "light", showTagline = false, className = "" }: LogoProps) {
  const isLight = tone === "light";
  const suffix = isLight ? "-light" : "";

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Image
        src={`/brand/mark${suffix}.png`}
        alt=""
        width={282}
        height={285}
        priority
        className="h-9 w-auto sm:h-11"
      />
      <span className="flex flex-col items-start">
        <Image
          src={`/brand/wordmark${suffix}.png`}
          alt="JYCoreNext"
          width={848}
          height={113}
          priority
          className="h-5 w-auto sm:h-6"
        />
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
