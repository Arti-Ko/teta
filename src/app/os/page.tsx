import type { Metadata } from "next";
import OsClient from "./OsClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://my-gstack-app.vercel.app";

export const metadata: Metadata = {
  title: "ARTI.OS — Интерактивное резюме",
  description:
    "Интерактивная OS-среда с профилем, навыками и кейсами Артема Козыренко. Senior системный аналитик: AI/LLM, агенты и системные интеграции.",
  alternates: {
    canonical: `${siteUrl}/os`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/os`,
    locale: "ru_RU",
    siteName: "Артем Козыренко",
    title: "ARTI.OS — Интерактивное резюме Артема Козыренко",
    description:
      "Откройте интерактивную OS с профилем, навыками и проектами системного аналитика.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ARTI.OS — Артем Козыренко" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ARTI.OS — Интерактивное резюме Артема Козыренко",
    description: "Интерактивная OS-среда. AI/LLM, AI-агенты, API и системная аналитика.",
    images: [{ url: "/opengraph-image", alt: "ARTI.OS — Артем Козыренко" }],
  },
};

export default function OsPage() {
  return <OsClient />;
}
