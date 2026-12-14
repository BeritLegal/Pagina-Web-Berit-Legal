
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
    default: "BERIT LEGAL | Firma de Abogados en Colombia",
    template: "%s | BERIT LEGAL",
  },

  description:
    "BERIT LEGAL S.A.S. es una firma de abogados que ofrece asesoría, consultoría y representación jurídica para personas y empresas en Colombia. Soluciones legales con responsabilidad, estrategia y compromiso.",

  keywords: [
    "firma de abogados en Colombia",
    "abogados en Colombia",
    "asesoría jurídica",
    "consultoría legal",
    "representación judicial",
    "representación extrajudicial",
    "servicios jurídicos para empresas",
    "asesoría legal para empresas",
    "abogados para personas naturales",
    "derecho civil",
    "derecho comercial",
    "derecho laboral",
    "derecho de familia",
    "derecho penal",
    "recuperación de cartera",
    "recaudo de cartera",
    "cobro prejurídico",
    "cobro jurídico",
  ],

  applicationName: "BERIT LEGAL",

  authors: [
    {
      name: "BERIT LEGAL S.A.S.",
    },
  ],

  creator: "BERIT LEGAL S.A.S.",
  publisher: "BERIT LEGAL S.A.S.",

  category: "Servicios jurídicos",

  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "BERIT LEGAL",
    title: "BERIT LEGAL | Firma de Abogados en Colombia",
    description:
      "Asesoría, consultoría y representación jurídica para personas y empresas. Conozca los servicios legales de BERIT LEGAL S.A.S. y nuestro compromiso con la protección de sus intereses.",
  },

  twitter: {
    card: "summary",
    title: "BERIT LEGAL | Firma de Abogados en Colombia",
    description:
      "Asesoría y representación jurídica para personas y empresas en Colombia. Conozca los servicios de BERIT LEGAL S.A.S.",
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
