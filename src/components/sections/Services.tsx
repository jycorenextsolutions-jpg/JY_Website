import { Container } from "@/components/ui/Container";
import { services } from "@/lib/services";

export function Services() {
  return (
    <section id="services" className="bg-navy pb-20 sm:pb-[120px]">
      <Container>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[0.8rem] tracking-[0.14em] text-muted uppercase">{"// JYCoreNextSolutions"}</p>
            <h2 className="mt-5 font-heading text-4xl leading-[1.05] font-medium tracking-[-0.035em] sm:text-5xl lg:text-[3.75rem]">
              Our <span className="text-sky">Services</span>
            </h2>
          </div>
          <p className="text-muted">Services that we provide to you.</p>
        </div>

        <ul className="flex flex-wrap gap-px overflow-hidden rounded-[20px] border border-line bg-line">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                className="group flex flex-[1_1_340px] flex-col gap-4 bg-navy px-8 pt-10 pb-11 transition-colors hover:bg-navy-800"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-sky">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid size-11 place-items-center rounded-full border border-line text-sky transition-colors group-hover:border-sky">
                    <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                </div>
                <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-mist">{service.title}</h3>
                <p className="leading-7 text-muted">{service.description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
