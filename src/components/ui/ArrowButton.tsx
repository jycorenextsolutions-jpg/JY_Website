import { ArrowRight } from "lucide-react";

type ArrowButtonProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** "solid" = blue pill, "outline" = bordered pill. */
  variant?: "solid" | "outline";
};

/** Pill CTA with a trailing arrow. */
export function ArrowButton({ href, children, className = "", variant = "solid" }: ArrowButtonProps) {
  const look =
    variant === "solid"
      ? "bg-sky font-semibold text-navy hover:bg-[#73D3F7]"
      : "border border-field font-medium text-mist hover:border-sky hover:text-sky";
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-[0.95rem] transition-colors ${look} ${className}`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}
