import { AppWindow, Code, LayoutGrid, ShoppingCart, Smartphone, Tag, type LucideIcon } from "lucide-react";
import { ArrowButton } from "@/components/ui/ArrowButton";

/** Badges that fly out of the logo core between 3 s and 7 s of the 10 s loop. */
const badges: { label: string; icon: LucideIcon }[] = [
  { label: "Web Apps", icon: AppWindow },
  { label: "Mobile Apps", icon: Smartphone },
  { label: "E-commerce", icon: ShoppingCart },
  { label: "Software Solutions", icon: Code },
  { label: "Affordable Price", icon: Tag },
  { label: "Custom ERPs", icon: LayoutGrid },
];

const ring =
  "hero-mv absolute top-[46.4%] left-[44.4%] -mt-[15%] -ml-[15%] aspect-square w-[30%] rounded-full border-2 border-sky";

function AnimatedLogo() {
  return (
    <div
      role="img"
      aria-label="JYCoreNext logo with our services: web apps, mobile apps, e-commerce, software solutions, affordable price, custom ERPs"
      className="relative aspect-[560/570] w-full max-w-[440px]"
    >
      <div aria-hidden className={`${ring} scale-[1.6] opacity-20`} style={{ animationName: "jy-calm", animationTimingFunction: "ease-out" }} />
      <div aria-hidden className={`${ring} opacity-0`} style={{ animationName: "jy-launch", animationTimingFunction: "ease-out" }} />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/hero/arm1.png" alt="" className="hero-mv absolute inset-0 size-full" style={{ animationName: "jy-arm1", animationTimingFunction: "ease-in-out" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/hero/arm2.png" alt="" className="hero-mv absolute inset-0 size-full" style={{ animationName: "jy-arm2", animationTimingFunction: "ease-in-out" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/hero/arm3.png" alt="" className="hero-mv absolute inset-0 size-full" style={{ animationName: "jy-arm3", animationTimingFunction: "ease-in-out" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/hero/core.png"
        alt=""
        className="hero-mv absolute inset-0 size-full origin-[44.4%_46.4%] drop-shadow-[0_0_22px_rgb(55_174_251/0.55)]"
        style={{ animationName: "jy-core", animationTimingFunction: "ease-in-out" }}
      />

      {badges.map(({ label, icon: Icon }, i) => (
        <div
          key={label}
          aria-hidden
          className="hero-mv absolute top-[46.4%] left-[44.4%] flex items-center gap-2 rounded-full border border-sky bg-navy-800 py-2 pr-3.5 pl-2.5 text-xs font-semibold whitespace-nowrap text-mist opacity-0 shadow-[0_8px_24px_rgb(13_30_55/0.6)] sm:text-sm"
          style={{ animationName: `jy-svc${i}`, animationTimingFunction: "ease-in-out" }}
        >
          <span className="grid size-7 place-items-center rounded-full bg-sky/15">
            <Icon className="size-4 text-sky" strokeWidth={2} />
          </span>
          {label}
        </div>
      ))}
    </div>
  );
}

const strip = ["Portfolios", "Web applications", "Mobile apps", "Custom ERPs", "E-commerce"];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-12 px-5 pt-14 pb-20 sm:px-8 md:pt-[72px] md:pb-24">
        <div className="min-w-0 flex-[999_1_480px]">
          <p className="font-mono text-[0.8rem] tracking-[0.14em] text-muted uppercase">{"// Software development"}</p>
          <h1 className="mt-6 font-heading text-[clamp(2.5rem,6vw,5.75rem)] leading-none font-medium tracking-[-0.045em] break-words">
            We Build
            <br />
            <span className="text-sky">Digital Solutions</span>
          </h1>
          <p className="mt-8 max-w-[580px] text-lg text-soft sm:text-xl">
            Transforming business ideas into powerful digital experiences through modern software development
            and innovative technology.
          </p>
          <div className="mt-11 flex flex-wrap gap-4">
            <ArrowButton href="#contact">Get Started Now</ArrowButton>
            <ArrowButton href="#services" variant="outline">
              Explore Our Services
            </ArrowButton>
          </div>
        </div>
        <div className="flex flex-[1_1_340px] justify-center px-12 sm:px-14 lg:px-0">
          <AnimatedLogo />
        </div>
      </div>

      <div className="border-y border-line">
        <p className="mx-auto flex max-w-[1280px] flex-wrap gap-x-8 gap-y-3 px-5 py-[22px] font-mono text-[0.8rem] tracking-[0.08em] text-muted uppercase sm:px-8">
          {strip.map((item, i) => (
            <span key={item} className="contents">
              {i > 0 && (
                <span aria-hidden className="text-sky">
                  ●
                </span>
              )}
              <span>{item}</span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
