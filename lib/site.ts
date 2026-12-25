export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "J-Tea",
  tagline: "Campus social & academic app for JIIT",
  description:
    "J-Tea is the campus social and academic Android app built exclusively for verified JIIT students (@mail.jiit.ac.in).",
  campusDomain: "@mail.jiit.ac.in",
  downloadHref: "/download",
  contactHref: "/help#contact",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Download", href: "/download" },
    { label: "Help", href: "/help" },
  ] satisfies NavItem[],
  footerLinks: [
    { label: "Download", href: "/download" },
    { label: "Help", href: "/help" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Contact / Report", href: "/help#contact" },
  ] satisfies NavItem[],
  disclaimer:
    "J-Tea is an independent, student-built community platform exclusively for verified JIIT students (@mail.jiit.ac.in) and is not officially affiliated with or endorsed by Jaypee Institute of Information Technology (JIIT).",
} as const;
