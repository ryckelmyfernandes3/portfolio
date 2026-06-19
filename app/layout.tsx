import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { profile, closing } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://ryckelmy.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Operações, dados e soluções`,
    template: `%s · ${profile.name}`,
  },
  description: closing,
  keywords: [
    "Ryckelmy Fernandes",
    "Prevenção de Perdas",
    "Business Intelligence",
    "Análise de Dados",
    "Varejo Farmacêutico",
    "Inteligência Artificial",
    "Engenharia de Produção",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: profile.name,
    title: `${profile.name} — Operações, dados e soluções`,
    description: closing,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Operações, dados e soluções`,
    description: closing,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
