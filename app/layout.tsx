import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://proximadeus.com"),
  title: "Proximadeus · Automatisez votre activité",
  description:
    "Proximadeus automatise les tâches répétitives des indépendants et des PME : devis, relances, CRM, facturation, emails. Gagnez du temps et du chiffre d'affaires.",
  openGraph: {
    title: "Proximadeus · Automatisez votre activité",
    description:
      "Devis, relances, CRM, facturation, emails : on automatise ce qui vous prend du temps.",
    url: "https://proximadeus.com",
    siteName: "Proximadeus",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f2" },
    { media: "(prefers-color-scheme: dark)", color: "#141416" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
