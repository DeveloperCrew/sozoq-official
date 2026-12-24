import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Inter, Geist, Geist_Mono } from "next/font/google";
import "@fontsource/bluu-next/700.css"; // headline font (Velvetyne, OFL)
import "@fontsource/cal-sans/400.css"; // case-study headings (OFL)
import { SITE_URL } from "@/lib/site";
/* global styles: the order of these files matters (CSS cascade) */
import "@/styles/global/01-base.css";
import "@/styles/global/02-work-footer.css";
import "@/styles/global/03-responsive.css";
import "@/styles/global/04-case-study.css";
import "@/styles/global/05-services-contact.css";
import "@/styles/global/06-case-extras-work.css";
import "@/styles/global/07-motion-navigation.css";
import "@/styles/global/08-legal-process-menus.css";
import "@/styles/mobile-home.css";
import "@/styles/desktop-home.css";
import "@/styles/cat-runner.css";
import ScrollEffects from "@/components/effects/ScrollEffects";
import RegisterSW from "@/components/effects/RegisterSW";
import OrganizationSchema from "@/components/seo/OrganizationSchema";
import { GoogleTagManager } from "@next/third-parties/google";
import OfflineGuard from "@/components/effects/OfflineGuard";
import ClickSound from "@/components/effects/ClickSound";
import Motion from "@/components/effects/Motion";
import "@/styles/motion.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--ff-familjen",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--ff-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--ff-geist",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--ff-geist-mono",
  display: "swap",
});
/* extra face used only by the mobile home (Figma: Geist Mono Medium) */
const geistMonoMd = Geist_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--ff-geist-mono-md",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SOZOQ | Creative Tech Agency for Web, App & UI/UX Design",
  description:
    "SOZOQ is a creative tech agency. We design and build websites, mobile apps, brands and UI/UX for startups and growing businesses.",
  // no alternates/canonical here, each page sets its own
  openGraph: {
    type: "website",
    siteName: "SOZOQ",
    title: "SOZOQ | Creative Tech Agency",
    description: "Design, develop and grow with us.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SOZOQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SOZOQ | Creative Tech Agency",
    description: "Design, develop and grow with us.",
    images: ["/og-image.png"],
  },
  appleWebApp: {
    capable: true,
    title: "SOZOQ",
    statusBarStyle: "default",
  },
};
const fontVars = [familjen, inter, geist, geistMono, geistMonoMd]
  .map((f) => f.variable)
  .join(" ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVars}>
      <GoogleTagManager gtmId="GTM-K3CB2JBW" />
      <body>
        <OrganizationSchema />
        <ScrollEffects />
        <RegisterSW />
        <OfflineGuard />
        <ClickSound />
        <Motion />
        {children}
      </body>
    </html>
  );
}
