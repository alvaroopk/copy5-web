import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DemoBanner from "@/components/DemoBanner";
import FloatingCall from "@/components/layout/FloatingCall";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_INDEXED, SITE_URL, BUSINESS } from "@/lib/constants";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Copy 5 — Imprenta y cartelería de gran formato en Chamberí, Madrid",
    template: "%s | Copy 5",
  },
  description:
    "Imprenta de gran formato en Chamberí, Madrid: cartelería, rotulación, señalización, lonas, vinilos, tarjetas de visita y papelería. Presupuesto sin compromiso.",
  keywords: [
    "imprenta Chamberí",
    "cartelería gran formato Madrid",
    "rotulación Madrid",
    "impresión de lonas Chamberí",
    "roll up Chamberí",
    "tarjetas de visita Madrid",
  ],
  authors: [{ name: BUSINESS.name }],
  alternates: { canonical: "/" },
  robots: {
    index: SITE_INDEXED,
    follow: SITE_INDEXED,
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title:
      "Copy 5 — Imprenta y cartelería de gran formato en Chamberí, Madrid",
    description:
      "Cartelería, rotulación, señalización y papelería con calidad profesional y trato de barrio en Chamberí, Madrid.",
    images: [
      {
        url: "/assets/presentacion.jpg",
        width: 1200,
        height: 630,
        alt: "Copy 5 — Imprenta de gran formato en Chamberí",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Copy 5 — Imprenta y cartelería de gran formato en Chamberí, Madrid",
    description:
      "Cartelería, rotulación y papelería profesional en Chamberí, Madrid. Presupuesto sin compromiso.",
    images: ["/assets/presentacion.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCall />
        <DemoBanner />
      </body>
    </html>
  );
}
