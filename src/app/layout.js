
import {
  Playfair_Display,
  Manrope,
  Cormorant_Garamond,
} from "next/font/google";

import "./globals.css";

import Navbar from "../components/layout/Navbar/Navbar";
import Footer from "../components/layout/Footer/Footer";

import StructuredData from "../components/seo/StructuredData";
import CursorHalo from "../components/animations/CursorHalo";

// Dominio configurable desde .env.local
const siteUrl = process.env.SITE_URL || "http://localhost:3000";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "BERIT LEGAL | Recuperación y Recaudo de Cartera",
    template: "%s | BERIT LEGAL",
  },

  description:
    "BERIT LEGAL ofrece soluciones profesionales de recuperación, negociación y recaudo de cartera para empresas en Colombia.",

  keywords: [
    "recuperación de cartera",
    "recaudo de cartera",
    "cobro prejurídico",
    "cobro jurídico",
    "gestión de cartera empresarial",
    "abogados en Colombia",
    "recuperación de cartera empresarial",
    "gestión de cobro en Colombia",
  ],

  applicationName: "BERIT LEGAL",

  authors: [
    {
      name: "BERIT LEGAL",
    },
  ],

  creator: "BERIT LEGAL",
  publisher: "BERIT LEGAL",

  category: "Servicios jurídicos",

  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "BERIT LEGAL",
    title: "BERIT LEGAL | Recuperación y Recaudo de Cartera",
    description:
      "Soluciones profesionales para la recuperación, negociación y gestión de cartera empresarial en Colombia.",
  },

  twitter: {
    card: "summary",
    title: "BERIT LEGAL | Recuperación y Recaudo de Cartera",
    description:
      "Soluciones profesionales para la recuperación y gestión de cartera empresarial en Colombia.",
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

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${playfair.variable} ${manrope.variable} ${cormorant.variable}`}
      >
        <CursorHalo />

        <StructuredData />

        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}
