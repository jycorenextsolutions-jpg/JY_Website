import Link from "next/link";
import { ArrowRight, BadgeCheck, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { getPublicEmail, siteConfig } from "@/lib/site";
import { services } from "@/lib/services";

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-5 font-mono text-[0.75rem] tracking-[0.14em] text-muted uppercase">{title}</h3>
      {children}
    </div>
  );
}

const linkClass = "text-sm text-soft transition-colors hover:text-sky";

export function Footer() {
  const email = getPublicEmail();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-navy">
      <div className="mx-auto grid w-full max-w-[1280px] gap-x-8 gap-y-12 px-5 pt-16 pb-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.35fr_0.65fr_1fr_1.4fr]">
        <div>
          <Link href="/#home" aria-label={`${siteConfig.name} home`}>
            <Logo showTagline />
          </Link>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-sky/50 px-3.5 py-1.5 text-sm font-medium text-mist">
            <BadgeCheck className="size-4 text-sky" aria-hidden />
            MSME Registered
            <span className="text-muted">· Udyam</span>
          </p>
          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">{siteConfig.description}</p>
          <SocialLinks className="mt-5" />
        </div>

        <FooterColumn title="Quick Links">
          <ul className="space-y-3">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={`/${item.href}`} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
          </ul>
        </FooterColumn>

        <FooterColumn title="Services">
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s.title}>
                <Link href="/#services" className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title="Contact Us">
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden />
              <a href={`mailto:${email}`} className={`[overflow-wrap:anywhere] ${linkClass}`}>
                {email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden />
              <span>
                {siteConfig.phones.map((phone, i) => (
                  <span key={phone.tel}>
                    {i > 0 && <span className="text-muted"> / </span>}
                    <a href={`tel:${phone.tel}`} className={linkClass}>
                      {phone.display}
                    </a>
                  </span>
                ))}
              </span>
            </li>
            <li>
              <Link href="/#contact-form" className="inline-flex items-center gap-1.5 font-medium text-sky hover:text-[#73D3F7]">
                Send us a message
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </li>
          </ul>
        </FooterColumn>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted sm:px-8">
          <p>
            Copyright © {year} {siteConfig.name}. All rights reserved.
          </p>
          <Link href="/privacy" className="transition-colors hover:text-sky">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
