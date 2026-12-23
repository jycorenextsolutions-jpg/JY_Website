import type { ReactNode, SVGProps } from "react";
import { siteConfig, type SocialPlatform } from "@/lib/site";

type IconProps = SVGProps<SVGSVGElement>;

/** Instagram glyph: rounded square, lens circle, flash dot. Stroke follows currentColor. */
export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** Add a glyph here when a new platform goes into siteConfig.social. */
const icons: Partial<Record<SocialPlatform, (props: IconProps) => ReactNode>> = {
  instagram: InstagramIcon,
};

export function SocialLinks({ className = "" }: { className?: string }) {
  if (siteConfig.social.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {siteConfig.social.map((s) => {
        const Icon = s.platform ? icons[s.platform] : undefined;
        return (
          <li key={s.href}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.name} on ${s.label} (opens in a new tab)`}
              className="grid size-11 place-items-center rounded-full border border-field text-mist transition-colors hover:border-sky hover:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
            >
              {Icon ? (
                <Icon className="size-5" />
              ) : (
                <span aria-hidden className="text-xs font-medium">
                  {s.label.slice(0, 2)}
                </span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
