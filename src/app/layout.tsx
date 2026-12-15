import type { Metadata } from "next";
import { Inter, EB_Garamond, Bodoni_Moda, Archivo_Narrow } from "next/font/google";
import { CHRISTMAS_EDITION_ENABLED } from "@/config/season";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cantata",
  display: "swap",
});

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-campaign",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adcintemplocentral.com.br"),
  title: {
    default: "Adcin Templo Central | Uma Família para Pertencer",
    template: "%s | Adcin Templo Central",
  },
  description:
    "Bem-vindos à Adcin Templo Central. Uma igreja evangélica em Ananindeua, fundamentada na Palavra, amando pessoas. Conheça nossos cultos e faça parte da família.",
  keywords: [
    "Igreja em Ananindeua",
    "ADCIN Templo Central",
    "Assembleia de Deus Ananindeua",
    "Igreja evangélica Cidade Nova",
    "Cultos em Ananindeua",
    "Culto da Família",
    "Escola Bíblica Ananindeua",
    "Igreja evangélica Pará",
  ],
  authors: [{ name: "ADCIN Templo Central" }],
  creator: "ADCIN Templo Central",
  publisher: "ADCIN Templo Central",
  alternates: {
    canonical: "https://adcintemplocentral.com.br",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://adcintemplocentral.com.br/",
    siteName: "Adcin Templo Central",
    title: "Adcin Templo Central | Uma família para pertencer",
    description:
      "Uma igreja evangélica em Ananindeua - PA construída para pessoas reais que buscam e amam a Deus. Venha nos visitar.",
    images: [
      {
        url: "https://adcintemplocentral.com.br/_MG_9831.jpg",
        width: 1200,
        height: 630,
        alt: "Adcin Templo Central",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adcin Templo Central | Uma família para pertencer",
    description:
      "Uma igreja evangélica em Ananindeua - PA construída para pessoas reais que buscam e amam a Deus. Venha nos visitar.",
    images: ["https://adcintemplocentral.com.br/_MG_9831.jpg"],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data (JSON-LD) para SEO local no Google
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    "name": "ADCIN - Templo Central",
    "alternateName": "Assembleia de Deus Cidade Nova - Templo Central",
    "description":
      "Uma igreja evangélica acolhedora em Ananindeua, PA, construída para pessoas reais que buscam e amam a Deus.",
    "image": "https://adcintemplocentral.com.br/_MG_9831.jpg",
    "logo": "https://adcintemplocentral.com.br/adcinvetor.png",
    "url": "https://adcintemplocentral.com.br/",
    "telephone": "+55-91-98825-4884",
    "email": "adcin.tc@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Cidade Nova III, R. SN 06, 100 - Cidade Nova",
      "addressLocality": "Ananindeua",
      "addressRegion": "PA",
      "postalCode": "67130-820",
      "addressCountry": "BR",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -1.3692778,
      "longitude": -48.4057302,
    },
    "hasMap": "https://maps.google.com/?q=ADCIN+-+Templo+Central",
    "sameAs": [
      "https://www.instagram.com/adcin.templocentral",
      "https://www.facebook.com/adcin.templocentral",
      "https://www.youtube.com/@adcintemplocentral.",
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "12:00",
        "closes": "13:00",
        "name": "Culto do Meio Dia",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Wednesday",
        "opens": "19:00",
        "closes": "21:00",
        "name": "Culto de Adoração",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Friday",
        "opens": "19:00",
        "closes": "21:00",
        "name": "Culto de Ensino",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "08:00",
        "closes": "10:30",
        "name": "Escola Bíblica",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Sunday",
        "opens": "18:00",
        "closes": "20:30",
        "name": "Culto da Família",
      },
    ],
  };

  return (
    <html
      lang="pt-BR"
      className={`scroll-smooth ${inter.variable} ${ebGaramond.variable} ${bodoniModa.variable} ${archivoNarrow.variable} ${
        CHRISTMAS_EDITION_ENABLED ? "christmas-edition" : ""
      }`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
          precedence="default"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
