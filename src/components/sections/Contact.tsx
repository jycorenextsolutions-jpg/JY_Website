import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicEmail, siteConfig } from "@/lib/site";
import { ContactBanner } from "./ContactBanner";

export function Contact() {
  const email = getPublicEmail();
  return (
    <section id="contact" aria-label="Contact">
      <ContactBanner />

      <div id="contact-form" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div aria-hidden className="bg-hatch absolute top-0 right-0 h-56 w-56 sm:h-72 sm:w-72" />
        <Container className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading label="Get In Touch" strong="Send Us a" light="Message" />
            <p className="mt-5 leading-8 text-muted">
              Tell us about your idea, project or business requirement. Share as much detail as you
              can — goals, timelines and any existing systems — and our team will get back to you.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sky-soft text-ocean ring-2 ring-sky">
                <Mail className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-ink">Email Us</p>
                <a href={`mailto:${email}`} className="break-all text-muted hover:text-ocean">
                  {email}
                </a>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sky-soft text-ocean ring-2 ring-sky">
                <Phone className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-heading text-sm font-semibold text-ink">Call Us</p>
                <p className="text-muted">
                  {siteConfig.phones.map((phone, i) => (
                    <span key={phone.tel}>
                      {i > 0 && " / "}
                      <a href={`tel:${phone.tel}`} className="hover:text-ocean">
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
          <ContactForm />
        </Container>
      </div>
    </section>
  );
}
