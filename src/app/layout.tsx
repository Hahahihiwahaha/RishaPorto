import type { Metadata } from "next";
import { Unbounded, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import { CosmicAmbience } from "@/components/CosmicAmbience";
import { CookieConsent } from "@/components/CookieConsent";
import "./globals.css";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: "Risha Mufliha Safira — Software Engineering Portfolio",
  description:
    "Portfolio of Risha Mufliha Safira, Software Engineering Technology student at IPB University — Unity game programming, mobile development (Kotlin/Flutter), Laravel web & GIS, and UI/UX design. Open for internship from January 2027.",
  keywords: [
    "Risha Mufliha Safira",
    "Software Engineering",
    "IPB University",
    "Game Programmer",
    "Unity",
    "Flutter",
    "Laravel",
    "Web-GIS",
    "UI/UX Designer",
    "Portfolio",
  ],
  openGraph: {
    title: "Risha Mufliha Safira — Software Engineering Portfolio",
    description:
      "Game Programmer, Mobile & Web Developer at IPB University. Explore projects, skills, and case studies.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/risha-hero.webp",
        alt: "Risha Mufliha Safira",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Risha Mufliha Safira — Software Engineering Portfolio",
    description:
      "Game Programmer, Mobile & Full-Stack Web Developer at IPB University.",
    images: ["/images/risha-hero.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative selection:bg-[#eb9eff]/30 selection:text-white">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#9cfce8] focus:text-[#030617] focus:font-semibold"
          >
            Skip to main content
          </a>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 cosmic-grid opacity-75 z-0"
          />
          <CosmicAmbience />
          {children}
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}
