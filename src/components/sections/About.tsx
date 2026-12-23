import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const photo = "block h-full w-full rounded-[20px] bg-navy-800 object-cover";

function Collage() {
  return (
    <div className="flex min-w-0 gap-4">
      <div className="relative aspect-[2/3] min-w-0 flex-1">
        <Image src="/images/desks.jpg" alt="Developers working at their desks" fill sizes="(min-width: 1024px) 300px, 45vw" className={photo} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="relative aspect-[4/3]">
          <Image src="/images/laptop.jpg" alt="Laptop showing application source code" fill sizes="(min-width: 1024px) 300px, 45vw" className={photo} />
        </div>
        <div className="relative aspect-[4/3]">
          <Image src="/images/team.jpg" alt="Team collaborating on laptops" fill sizes="(min-width: 1024px) 300px, 45vw" className={photo} />
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="bg-navy py-20 sm:py-[120px]">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Collage />

        <div>
          <SectionHeading label="Our Story" strong="About" light={"JYCoreNext\u200BSolutions"} />
          <p className="mt-7 text-xl text-mist">
            Reliable, scalable and user-friendly software — built around your business.
          </p>
          <p className="mt-4 leading-8 text-muted">
            JYCoreNextSolutions is a software development company focused on building reliable, scalable, and
            user-friendly digital solutions.
          </p>
          <p className="mt-4 leading-8 text-muted">
            We work with businesses to understand their requirements and transform ideas into practical software
            applications. Our approach combines modern technologies, thoughtful engineering, and a commitment to
            quality.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[20px] border border-line bg-navy-800 px-6 py-5">
            <div>
              <p className="font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">{"// Founder"}</p>
              <p className="mt-1 font-heading text-lg font-medium text-mist">
                Justin S Varughese <span className="text-muted">:</span>{" "}
                <span className="text-sky">Founder &amp; Proprietor</span>
              </p>
            </div>
          </div>

          <ArrowButton href="#services" variant="outline" className="mt-9">
            Explore Our Services
          </ArrowButton>
        </div>
      </Container>
    </section>
  );
}
