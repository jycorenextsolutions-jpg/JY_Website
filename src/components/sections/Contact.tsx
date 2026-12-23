import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { getPublicEmail, siteConfig } from "@/lib/site";
import { ContactBanner } from "./ContactBanner";

const iconDisc = "grid size-12 shrink-0 place-items-center rounded-full border border-line bg-navy-800 text-sky";

export function Contact() {
  const email = getPublicEmail();
  return (
    <section id="contact" aria-label="Contact" className="bg-navy">
      <ContactBanner />

      <div id="contact-form" className="py-20 sm:py-[120px]">
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading label="Get In Touch" strong="Send Us a" light="Message" />
            <p className="mt-6 leading-8 text-muted">
              Tell us about your idea, project or business requirement. Share as much detail as you can — goals,
              timelines and any existing systems — and our team will get back to you.
            </p>
            <div className="mt-9 flex items-center gap-4">
              <span className={iconDisc}>
                <Mail className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">Email Us</p>
                <a href={`mailto:${email}`} className="break-all text-mist transition-colors hover:text-sky">
                  {email}
                </a>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <span className={iconDisc}>
                <Phone className="size-5" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">Call Us</p>
                <p className="text-mist">
                  {siteConfig.phones.map((phone, i) => (
                    <span key={phone.tel}>
                      {i > 0 && <span className="text-muted"> / </span>}
                      <a href={`tel:${phone.tel}`} className="transition-colors hover:text-sky">
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </div>
            {siteConfig.social.length > 0 && (
              <div className="mt-8">
                <p className="font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">Follow Us</p>
                <SocialLinks className="mt-3" />
              </div>
            )}
          </div>
          <ContactForm />
        </Container>
      </div>
    </section>
  );
}
