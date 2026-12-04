import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { SmoothScrollProvider } from "@/lib/animations/SmoothScrollProvider";
import { SITE_URL } from "@/lib/site";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Gowtham V — Software & AI Engineer & Builder",
    template: "%s | Gowtham V",
  },
  description:
    "Portfolio of Gowtham V. Software & AI engineer building web, mobile, AI & hardware projects from concept to deployment.",
  keywords: [
    "Gowtham V",
    "Software & AI Engineer",
    "Software Engineer",
    "AI Engineer",
    "Creative Developer",
    "Full-Stack",
    "Next.js",
    "TypeScript",
    "Redis",
    "RP2040",
    "QMK",
    "Sim Racing",
    "AI Agents",
  ],
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Gowtham V Portfolio",
    title: "Gowtham V — Software & AI Engineer & Builder",
    description:
      "Building web, mobile, AI & hardware projects. Taking ideas from concept → development → deployment.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gowtham V — Software & AI Engineer & Builder",
    description:
      "Building web, mobile, AI & hardware projects. Concept → development → deployment.",
    creator: "@GowthamVijay162",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.role,
      url: SITE_URL,
      email: `mailto:${profile.email}`,
      sameAs: [
        profile.social.github,
        profile.social.linkedin,
        ...(profile.social.twitter ? [profile.social.twitter] : []),
      ],
    },
    {
      "@type": "WebSite",
      name: "Gowtham V Portfolio",
      url: SITE_URL,
      author: {
        "@type": "Person",
        name: profile.name,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F3F2EE] text-[#111111] selection:bg-[#111111] selection:text-[#F3F2EE]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />
        </SmoothScrollProvider>
        <Analytics />
      </body>
    </html>
  );
}
