import { ChevronRight } from "lucide-react";

type ArrowButtonProps = { href: string; children: React.ReactNode; className?: string };

/** Pill CTA with a trailing chevron disc, as used throughout the reference. */
export function ArrowButton({ href, children, className = "" }: ArrowButtonProps) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-4 rounded-full bg-ocean py-1.5 pl-6 pr-1.5 font-heading text-[0.95rem] font-medium text-white shadow-lg shadow-ocean/25 transition-colors hover:bg-ocean-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${className}`}
    >
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-ocean-deep transition-transform group-hover:translate-x-0.5 group-hover:bg-sky">
        <ChevronRight className="size-4" aria-hidden />
      </span>
    </a>
  );
}
