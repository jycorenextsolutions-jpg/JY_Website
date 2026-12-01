import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/site";

export function ContactBanner() {
  return (
    <div className="relative isolate overflow-hidden bg-navy">
      <div className="absolute inset-y-0 left-0 -z-10 w-full lg:w-[58%]">
        <Image
          src={`${images.contact}?auto=format&fit=crop&w=1400&q=75`}
          alt=""
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover"
        />
        <div aria-hidden className="absolute inset-0 bg-navy/80 lg:bg-navy/45" />
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-transparent via-navy/40 to-navy lg:block" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2">
        <div className="lg:col-start-2 lg:pl-6">
          <SectionHeading
            tone="onDark"
            label="JYCoreNextSolutions"
            strong="Let's Build Something"
            light="Great Together"
          />
          <p className="mt-5 max-w-lg leading-8 text-white/85">
            Have an idea or business requirement? Get in touch with our team and let&apos;s discuss how
            we can help.
          </p>
          <ArrowButton href="#contact-form" className="mt-8">
            Contact Us Now
          </ArrowButton>
        </div>
      </div>
    </div>
  );
}
