
import { contactInfo } from "../../app/data/contact";

const siteUrl = process.env.SITE_URL || "http://localhost:3000";

export default function StructuredData() {
  const email = contactInfo.email.address;
  const whatsapp = contactInfo.whatsapp.number;

  const socialProfiles = [
    contactInfo.social.instagram,
    contactInfo.social.linkedin,
    contactInfo.social.facebook,
  ].filter(Boolean);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${siteUrl}/#legalservice`,

    name: "BERIT LEGAL",

    url: siteUrl,

    description:
      "Servicios jurídicos orientados a la recuperación, negociación y gestión de cartera empresarial en Colombia.",

    logo: `${siteUrl}/images/logo-berit-legal.png`,

    image: `${siteUrl}/images/logo-berit-legal.png`,

    areaServed: {
      "@type": "Country",
      name: "Colombia",
    },

    address: {
      "@type": "PostalAddress",
      addressLocality: contactInfo.location.city,
      addressCountry: "CO",
    },

    knowsAbout: [
      "Recuperación de cartera",
      "Recaudo de cartera",
      "Cobro prejurídico",
      "Cobro jurídico",
      "Negociación de acuerdos de pago",
      "Gestión empresarial de cartera",
    ],

    ...(socialProfiles.length > 0 && {
      sameAs: socialProfiles,
    }),

    ...((email || whatsapp) && {
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Atención al cliente",
        ...(email && { email }),
        ...(whatsapp && { telephone: whatsapp }),
        availableLanguage: "Spanish",
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
