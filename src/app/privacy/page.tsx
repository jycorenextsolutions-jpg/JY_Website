import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Logo } from "@/components/ui/Logo";
import { getPublicEmail, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `How ${siteConfig.name} collects, uses and protects the personal information you share through this website.`,
};

export default function PrivacyPage() {
  const email = getPublicEmail();
  const phones = siteConfig.phones.map((p) => p.display).join(" / ");

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-navy/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-5 px-4 py-3.5 sm:px-8 md:py-[18px]">
          <Link href="/" aria-label={`${siteConfig.name} home`}>
            <Logo showTagline size="lg" />
          </Link>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-field px-4 py-2.5 text-sm font-medium text-mist transition-colors hover:border-sky hover:text-sky"
          >
            <ArrowLeft className="size-4" aria-hidden />
            <span className="hidden sm:inline">Back to home</span>
            <span className="sm:hidden">Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[860px] px-5 pt-16 pb-24 sm:px-8">
        <p className="font-mono text-[0.8rem] tracking-[0.14em] text-muted uppercase">{"// Legal"}</p>
        <h1 className="mt-5 font-heading text-4xl leading-[1.05] font-medium tracking-[-0.035em] sm:text-6xl">
          Privacy <span className="text-sky">Policy</span>
        </h1>
        <p className="mt-5 text-muted">Last updated: 2026</p>

        <div className="prose-policy mt-6">
          <h2>1. Who we are</h2>
          <p>
            {siteConfig.name} (“we”, “us”, “our”) is a software development business based in India, run as a sole
            proprietorship by Justin S Varughese. This policy explains what personal information we collect through
            this website, how we use it, and the choices you have.
          </p>

          <h2>2. Information we collect</h2>
          <p>We only collect information that you choose to share with us:</p>
          <ul>
            <li>
              <strong>Contact form:</strong> your full name, email address, subject and message.
            </li>
            <li>
              <strong>Email or phone:</strong> your email address or phone number, and anything you tell us about your
              project.
            </li>
            <li>
              <strong>Basic technical data:</strong> like most websites, our hosting provider may automatically record
              basic technical details such as IP address, browser type and pages visited, for security and to keep the
              website working.
            </li>
          </ul>
          <p>
            We do not ask for passwords, bank or card details, health information or other sensitive personal data
            through this website. Please do not send such information in the contact form.
          </p>

          <h2>3. How we use your information</h2>
          <ul>
            <li>To reply to your enquiry and discuss your requirements.</li>
            <li>To prepare quotations and deliver the services you ask for.</li>
            <li>To keep a record of our communication with you.</li>
            <li>To meet our legal and tax obligations.</li>
          </ul>
          <p>We will not use your information for any purpose unrelated to these without asking you first.</p>

          <h2>4. Sharing your information</h2>
          <p>
            We do not sell, rent or trade your personal information. We share it only with service providers who help
            us run this website and our email (such as hosting and email services), and only as much as they need to
            provide that service. We may also disclose information if the law requires it.
          </p>

          <h2>5. How we protect your information</h2>
          <p>
            We take reasonable steps to keep your information safe from unauthorised access, loss or misuse. However,
            no method of sending or storing data over the internet is completely secure.
          </p>

          <h2>6. How long we keep it</h2>
          <p>
            We keep your information only for as long as we need it to respond to you, carry out any work you hire us
            for, and keep the business records the law requires. After that, we delete it.
          </p>

          <h2>7. Your choices and rights</h2>
          <p>You can ask us at any time to:</p>
          <ul>
            <li>tell you what personal information we hold about you,</li>
            <li>correct information that is wrong or out of date,</li>
            <li>delete your information, or</li>
            <li>stop using it (withdraw your consent).</li>
          </ul>
          <p>To do this, contact us using the details below. We will respond within one month.</p>

          <h2>8. Cookies</h2>
          <p>
            We do not use cookies for advertising or to track you across other websites. If we start using analytics or
            similar tools in the future, we will update this policy first.
          </p>

          <h2>9. Children</h2>
          <p>
            Our services are meant for businesses and adults. This website is not directed at children under 18, and
            we do not knowingly collect their personal information.
          </p>

          <h2>10. Changes to this policy</h2>
          <p>
            We may update this policy from time to time. The latest version will always be on this page, with the date
            it takes effect shown at the top.
          </p>

          <h2>11. Contact and grievance officer</h2>
          <p>
            If you have any question, request or complaint about how we handle your personal information, please
            contact:
          </p>
          <div className="mt-5 rounded-[20px] border border-line bg-navy-800 px-6 py-5 leading-8">
            <p className="!m-0 font-heading text-lg font-medium !text-mist">Justin S Varughese</p>
            <p className="!m-0">Founder &amp; Proprietor, {siteConfig.name}</p>
            <p className="!m-0">
              Email:{" "}
              <a href={`mailto:${email}`} className="text-sky hover:underline">
                {email}
              </a>
            </p>
            <p className="!m-0">Phone: {phones}</p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
