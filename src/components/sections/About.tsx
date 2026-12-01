import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/site";

const img = (src: string, w: number) => `${src}?auto=format&fit=crop&w=${w}&q=75`;

function Collage() {
  return (
    <div className="relative mx-auto aspect-[10/11] w-full max-w-[480px]">
      {/* Sky-blue connector frame behind the photos */}
      <span aria-hidden className="absolute top-[14%] right-[4%] bottom-[14%] left-[30%] border-2 border-sky" />

      <div className="absolute top-0 left-0 h-[48%] w-[62%] overflow-hidden shadow-xl">
        <Image src={img(images.aboutPrimary, 700)} alt="Developers working at their desks" fill sizes="(min-width: 1024px) 300px, 60vw" className="object-cover" />
      </div>
      <div className="absolute top-[26%] right-0 z-10 h-[46%] w-[60%] overflow-hidden border-4 border-white shadow-2xl">
        <Image src={img(images.aboutSecondary, 700)} alt="Laptop showing application source code" fill sizes="(min-width: 1024px) 290px, 60vw" className="object-cover" />
      </div>
      <div className="absolute bottom-0 left-[5%] z-20 h-[42%] w-[60%] overflow-hidden border-4 border-white shadow-2xl">
        <Image src={img(images.aboutTertiary, 700)} alt="Team collaborating on laptops" fill sizes="(min-width: 1024px) 290px, 60vw" className="object-cover" />
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-mist py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Collage />

        <div className="relative">
          <div aria-hidden className="bg-hatch absolute -top-10 -left-8 h-48 w-48 sm:h-64 sm:w-64" />
          <div className="relative">
            <SectionHeading label="Our Story" strong="About" light="JYCoreNextSolutions" className="[&_h2]:break-words" />
            <p className="mt-5 font-medium text-ink/80">
              Reliable, scalable and user-friendly software — built around your business.
            </p>
            <p className="mt-5 leading-8 text-muted">
              JYCoreNextSolutions is a software development company focused on building reliable,
              scalable, and user-friendly digital solutions.
            </p>
            <p className="mt-5 leading-8 text-muted">
              We work with businesses to understand their requirements and transform ideas into
              practical software applications. Our approach combines modern technologies, thoughtful
              engineering, and a commitment to quality.
            </p>
            <ArrowButton href="#services" className="mt-9">
              Explore Our Services
            </ArrowButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
