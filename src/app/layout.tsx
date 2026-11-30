import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Prime Imóveis - Encontre seu lar ideal com especialistas",
    template: "%s | Prime Imóveis",
  },
  description: "Corretora de imóveis especializada. Agende visitas online, simule financiamento e conte com assessoria completa do agendamento às chaves na mão. 500+ famílias atendidas.",
  keywords: ["imóveis", "corretora", "comprar apartamento", "financiamento imobiliário", "agendar visita", "imobiliária São Paulo"],
  authors: [{ name: "Prime Imóveis" }],
  creator: "Prime Imóveis",
  publisher: "Prime Imóveis",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://primeimoveis.com.br",
    siteName: "Prime Imóveis",
    title: "Prime Imóveis - Encontre seu lar ideal",
    description: "Corretora de imóveis com especialistas por bairro. Agendamento online, simulação de financiamento e assessoria completa.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Prime Imóveis - Sua corretora de confiança",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Imóveis - Encontre seu lar ideal",
    description: "Corretora de imóveis com especialistas por bairro. Agendamento online e assessoria completa.",
    images: ["/og-image.jpg"],
    creator: "@primeimoveis",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.whatsapp.com" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}