import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { SmoothScrollProvider } from "@/lib/animations/SmoothScrollProvider";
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
  metadataBase: new URL("https://gowthamv.dev"),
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
  authors: [{ name: "Gowtham V", url: "https://gowthamv.dev" }],
  creator: "Gowtham V",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gowthamv.dev",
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
    creator: "@gowtz",
  },
  robots: {
    index: true,
    follow: true,
  },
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
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
