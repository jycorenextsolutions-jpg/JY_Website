import { ChevronsRight, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { getPublicEmail, siteConfig } from "@/lib/site";
import { services } from "@/lib/services";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-semibold text-ink">{title}</h3>
      <span aria-hidden className="mt-2 mb-5 block h-0.5 w-8 bg-ocean" />
      {children}
    </div>
  );
}

const linkClass = "inline-flex items-start gap-1 text-sm text-muted transition-colors hover:text-ocean";

export function Footer() {
  const email = getPublicEmail();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-mist">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 pt-16 pb-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1fr]">
        <div>
          <a href="#home" aria-label={`${siteConfig.name} home`}>
            <Logo tone="dark" showTagline />
          </a>
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">{siteConfig.description}</p>
          {siteConfig.social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3">
              {siteConfig.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-ocean px-3 py-1 text-xs font-medium text-ocean hover:bg-ocean hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <FooterColumn title="Quick Links">
          <ul className="space-y-3">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  <ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-ocean" aria-hidden />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Services">
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className={linkClass}>
                  <ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-ocean" aria-hidden />
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Contact Us">
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ocean text-white">
                <Mail className="size-4" aria-hidden />
              </span>
              <span className="text-sm">
                <span className="block font-semibold text-ink">Email Us:</span>
                <a href={`mailto:${email}`} className="break-all text-muted hover:text-ocean">
                  {email}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ocean text-white">
                <Phone className="size-4" aria-hidden />
              </span>
              <span className="text-sm">
                <span className="block font-semibold text-ink">Call Us:</span>
                {siteConfig.phones.map((phone) => (
                  <a key={phone.tel} href={`tel:${phone.tel}`} className="block text-muted hover:text-ocean">
                    {phone.display}
                  </a>
                ))}
              </span>
            </li>
            <li>
              <a href="#contact-form" className={linkClass}>
                <ChevronsRight className="mt-0.5 size-3.5 shrink-0 text-ocean" aria-hidden />
                Send us a message
              </a>
            </li>
          </ul>
        </FooterColumn>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8">
        <div className="flex items-center gap-4 text-center text-sm text-muted">
          <span aria-hidden className="h-px flex-1 bg-slate-300" />
          <p>
            Copyright © {year} {siteConfig.name}. All rights reserved.
          </p>
          <span aria-hidden className="h-px flex-1 bg-slate-300" />
        </div>
      </div>
    </footer>
  );
}
