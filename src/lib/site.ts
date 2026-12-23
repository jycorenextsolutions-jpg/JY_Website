/** Site-wide settings. */
export type NavItem = { label: string; href: `#${string}` };
export type Phone = { display: string; tel: string };
/** Platforms that have (or will have) an icon in components/ui/SocialIcons.tsx. */
export type SocialPlatform = "instagram" | "linkedin" | "facebook" | "whatsapp" | "youtube";
export type SocialLink = { label: string; href: string; platform?: SocialPlatform };

export const siteConfig = {
  name: "JYCoreNextSolutions",
  description:
    "JYCoreNextSolutions builds reliable, scalable and user-friendly software: portfolios, web apps, mobile apps, custom ERPs and e-commerce.",
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  phones: [
    { display: "+91 7025710586", tel: "+917025710586" },
    { display: "+91 6238459608", tel: "+916238459608" },
  ] satisfies Phone[],
  // To add a platform later, add one entry here (and its glyph in SocialIcons.tsx if it has none yet).
  social: [
    { label: "Instagram", href: "https://www.instagram.com/jycorenext_solutions/", platform: "instagram" },
  ] satisfies SocialLink[] as SocialLink[],
};

/** Public contact email (override with NEXT_PUBLIC_CONTACT_EMAIL). */
export function getPublicEmail(): string {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "jycorenextsolutions@gmail.com";
}
