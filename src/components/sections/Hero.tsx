import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { images } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy">
      <Image
        src={`${images.hero}?auto=format&fit=crop&w=2000&q=75`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy/75" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/30" />

      <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-20 sm:px-8 md:pt-32 lg:pl-24">
        <div className="relative">
          {/* Vertical label beside the frame */}
          <p
            aria-hidden
            className="absolute top-0 -left-12 hidden font-heading text-sm font-medium tracking-[0.3em] text-sky [writing-mode:vertical-rl] lg:block"
          >
            SOFTWARE DEVELOPMENT
          </p>

          {/* Framed headline block */}
          <div className="relative pt-8 pb-8 pl-6 sm:pt-12 sm:pl-12">
            <span aria-hidden className="absolute inset-y-0 left-0 w-28 border-y-2 border-l-2 border-sky sm:w-[200px]" />
            <span aria-hidden className="absolute top-0 left-28 h-8 w-0.5 -translate-x-full bg-sky sm:left-[200px] sm:h-10" />
            <span aria-hidden className="absolute bottom-0 left-[200px] hidden h-28 w-0.5 -translate-x-full bg-sky sm:block" />

            <h1 className="relative font-heading font-extrabold text-white uppercase">
              <span className="block text-6xl leading-[0.95] tracking-tight sm:text-8xl lg:text-[7.5rem]">We</span>
              <span className="block text-6xl leading-[0.95] tracking-tight sm:text-8xl lg:text-[7.5rem]">Build</span>
              <span className="mt-2 block text-[1.65rem] leading-tight font-bold tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Digital Solutions
              </span>
            </h1>

            <p className="relative mt-6 max-w-md text-base leading-relaxed text-white/85 sm:ml-[176px] sm:text-lg">
              Transforming business ideas into powerful digital experiences through modern software
              development and innovative technology.
            </p>
          </div>

          <ArrowButton href="#contact" className="mt-6 sm:ml-[224px]">
            Get Started Now
          </ArrowButton>
        </div>
      </div>

      {/* Decorative scroll indicator, right edge */}
      <div aria-hidden className="absolute top-1/2 right-8 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex">
        <span className="grid size-4 place-items-center rounded-full border-2 border-white">
          <span className="size-1 rounded-full bg-white" />
        </span>
        <span className="h-28 w-px bg-white/60" />
        <span className="size-1.5 rounded-full bg-white/70" />
        <span className="size-1.5 rounded-full bg-white/70" />
        <span className="size-1.5 rounded-full bg-white/70" />
      </div>
    </section>
  );
}
