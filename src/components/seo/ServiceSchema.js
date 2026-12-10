
const siteUrl = process.env.SITE_URL || "http://localhost:3000";

export default function ServiceSchema({
  name,
  description,
  path,
  serviceType,
}) {
  if (!name || !description || !path) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${new URL(path, siteUrl).toString()}#service`,

    name,
    description,
    url: new URL(path, siteUrl).toString(),

    provider: {
      "@type": "LegalService",
      "@id": `${siteUrl}/#legalservice`,
      name: "BERIT LEGAL",
      url: siteUrl,
    },

    areaServed: {
      "@type": "Country",
      name: "Colombia",
    },

    ...(serviceType && { serviceType }),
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
