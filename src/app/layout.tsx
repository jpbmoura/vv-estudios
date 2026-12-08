import type { Metadata, Viewport } from "next";
import { Abril_Fatface, Special_Gothic } from "next/font/google";
import { introScript } from "@/components/layout/Intro";
import { site } from "@/content/site";
import "./globals.css";

const abril = Abril_Fatface({
  variable: "--font-abril",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Variável: cobre os pesos 400, 500 e 700 do DS num arquivo só
const gothic = Special_Gothic({
  variable: "--font-gothic",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Escola de atuação e produtora teatral em Curitiba`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: "Vilela Vianna Estúdios: logo colado com fita azul sobre papel rosa, ao lado do busto de Davi fazendo bola de chiclete" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  // creme: a barra do navegador emenda com o header
  themeColor: "#e4ded3",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "PerformingArtsTheater"],
  name: site.name,
  url: site.url,
  // O Google só aceita logo em PNG/JPG nos dados estruturados
  logo: `${site.url}/brand/logos/logo-escada-vinho.png`,
  image: `${site.url}/images/fachada.png`,
  email: site.email,
  telephone: "+55 41 98809-7186",
  sameAs: [site.instagramHref],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${abril.variable} ${gothic.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
