import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/lib/services";

function ServiceIcon({ icon: Icon }: { icon: Service["icon"] }) {
  return (
    <div className="relative mx-auto size-36">
      {/* Outer ring with two orbit dots; rotates on hover */}
      <div className="absolute inset-0 rounded-full border-2 border-sky transition-transform duration-700 ease-out group-hover:rotate-[160deg]">
        <span className="absolute top-0 left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocean" />
        <span className="absolute top-[14.6%] left-[14.6%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocean" />
      </div>
      <div className="absolute inset-2.5 grid place-items-center rounded-full bg-sky-soft shadow-[inset_0_-6px_14px_rgb(57_181_216/0.18)] transition-colors duration-300 group-hover:bg-sky">
        <Icon className="size-12 text-navy transition-colors duration-300 group-hover:text-white" strokeWidth={1.75} aria-hidden />
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="center"
          label="JYCoreNextSolutions"
          strong="Our"
          light="Services"
          subtitle="Services that we provide to you."
        />

        <ul className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.title} className="group text-center">
              <ServiceIcon icon={service.icon} />
              <h3 className="mx-auto mt-7 max-w-[16rem] font-heading text-xl leading-snug font-bold text-ink sm:text-[1.35rem]">
                {service.title}
              </h3>
              <p className="mx-auto mt-4 max-w-sm leading-7 text-muted">{service.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
