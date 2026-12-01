export type NavItem = { label: string; href: `#${string}` };
export type SocialLink = { label: string; href: string };

export const siteConfig = {
  name: "JYCoreNextSolutions",
  description:
    "JYCoreNextSolutions is a software development company building reliable, scalable and user-friendly web, mobile and cloud solutions.",
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  /**
   * Add real profile URLs here (e.g. { label: "LinkedIn", href: "https://..." }).
   * Social links are only rendered when this list is non-empty.
   */
  social: [] as SocialLink[],
};

/**
 * Public email shown in the footer/contact section. Read on the server only.
 * Falls back to the inbox that receives contact-form messages.
 */
export function getPublicEmail(): string | undefined {
  return process.env.COMPANY_EMAIL || process.env.CONTACT_EMAIL || undefined;
}

export const images = {
  hero: "https://images.unsplash.com/photo-1552664730-d307ca884978",
  aboutPrimary: "https://images.unsplash.com/photo-1551434678-e076c223a692",
  aboutSecondary: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  aboutTertiary: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
  contact: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
};
