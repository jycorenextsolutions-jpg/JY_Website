import { ArrowButton } from "@/components/ui/ArrowButton";

export function ContactBanner() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
      <div className="relative isolate overflow-hidden rounded-[28px] border border-line bg-navy-800 px-6 py-14 sm:px-14 sm:py-20">
        {/* soft blue glow */}
        <div
          aria-hidden
          className="absolute -top-32 -right-24 -z-10 size-[420px] rounded-full bg-sky/15 blur-3xl"
        />
        <p className="font-mono text-[0.8rem] tracking-[0.14em] text-muted uppercase">{"// JYCoreNextSolutions"}</p>
        <h2 className="mt-5 max-w-3xl font-heading text-4xl leading-[1.05] font-medium tracking-[-0.035em] sm:text-5xl lg:text-[3.75rem]">
          Let&apos;s Build Something <span className="text-sky">Great Together</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg text-soft">
          Have an idea or business requirement? Get in touch with our team and let&apos;s discuss how we can help.
        </p>
        <ArrowButton href="#contact-form" className="mt-9">
          Contact Us Now
        </ArrowButton>
      </div>
    </div>
  );
}
