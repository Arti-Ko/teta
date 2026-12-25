import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Mono, Space_Grotesk, Noto_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-gstack-app.vercel.app";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["cyrillic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0F0F0E" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Артем Козыренко - Senior системный аналитик",
    template: "%s | Артем Козыренко",
  },
  description:
    "Системный аналитик с 4+ годами опыта. AI/LLM, AI-агенты, требования, API и интеграции. Кейсы с BPMN, C4 и Use Cases.",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    locale: "ru_RU",
    siteName: "Артем Козыренко",
    title: "Артем Козыренко - Senior системный аналитик",
    description: "Системный аналитик. AI/LLM, AI-агенты, интеграции, BPMN и C4.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Артем Козыренко - Senior системный аналитик" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Артем Козыренко - Senior системный аналитик",
    description: "Системный аналитик. AI/LLM, AI-агенты, интеграции, BPMN и C4.",
    images: [{ url: "/opengraph-image", alt: "Артем Козыренко - Senior системный аналитик" }],
  },
  robots: { index: true, follow: true },
  verification: { google: "-Ecb7X2duBqC67zqkRcgCEVmf55-T5VBiAVpJ7lFwoI" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Артем Козыренко",
  jobTitle: "Senior системный аналитик",
  url: siteUrl,
  image: `${siteUrl}/avatar.jpg`,
  sameAs: ["https://t.me/SleepyCoffeeT", "https://www.linkedin.com/in/arti-k-renko/"],
  email: "arti.k.renko@gmail.com",
  knowsAbout: [
    "Business Analysis", "Systems Analysis", "BPMN 2.0", "UML", "C4", "ERD",
    "Requirements Engineering", "User Story", "Use Case", "SQL", "JavaScript",
    "REST API", "Fintech", "AI", "LLM", "RAG", "AI agents",
    "Confluence", "Jira", "Miro", "Figma", "Git",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${dmSans.variable} ${spaceMono.variable} ${spaceGrotesk.variable} ${notoSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent flash-of-wrong-theme by reading localStorage before first paint */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches);if(d)document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
