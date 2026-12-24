import type { FooterLink, NavLink } from "@/types";
import { SERVICE_ICONS } from "./assets";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home", active: true },
  { label: "Service", href: "/#service" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

/* nav used on inner pages: section links point back to the home page */
export const CASE_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/", active: true },
  { label: "Service", href: "/#service" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

/* nav used on every inner page (services, work, contact, terms, privacy) */
export const INNER_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Service", href: "/#service" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_MENU_ITEMS = [
  {
    label: "App Development",
    href: "/services/app-development",
    icon: SERVICE_ICONS.app,
  },
  {
    label: "Website Development",
    href: "/services/website-development",
    icon: SERVICE_ICONS.website,
  },
  {
    label: "Branding",
    href: "/services/branding",
    icon: SERVICE_ICONS.branding,
  },
  {
    label: "UI/UX Design",
    href: "/services/ui-ux-design",
    icon: SERVICE_ICONS.uiux,
  },
  {
    label: "SEO & Marketing",
    href: "/services/seo-marketing",
    icon: SERVICE_ICONS.seo,
  },
  {
    label: "CMS Development",
    href: "/services/cms-development",
    icon: SERVICE_ICONS.cms,
  },
];

/* ---------- Footer ---------- */
export const FOOTER_LINKS: FooterLink[] = [
  { label: "Privacy & Policy", href: "/privacy", external: false },
  { label: "Terms & Conditions", href: "/terms", external: false },
  {
    label: "Instagram",
    href: "https://www.instagram.com/sozoq.tech?rpxt=cXI5eGYwOHIydDZ2",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/sozoqtech/",
    external: true,
  },
];
