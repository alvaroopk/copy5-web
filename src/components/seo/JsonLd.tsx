import { BUSINESS, SITE_URL } from "@/lib/constants";

/**
 * Structured data (schema.org) for the local business.
 * Subtype "PrintShop" — Copy 5 is a print + large-format signage shop.
 * Rendered as a sanitized <script type="application/ld+json"> per Next.js guidance.
 * No geo coordinates are emitted: the scrapper output has no lat/lon, so we do not invent them.
 */
export default function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PrintShop",
    name: BUSINESS.name,
    legalName: "Copy 5, S.A.",
    description:
      "Imprenta digital y empresa de rotulación y cartelería de gran formato en Chamberí, Madrid. Impresión, señalización, lonas, vinilos, tarjetas de visita y papelería para empresas y particulares.",
    url: SITE_URL,
    telephone: "+34915341094",
    email: BUSINESS.email,
    image: `${SITE_URL}/assets/presentacion.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cristóbal Bordiú 40",
      addressLocality: "Madrid",
      addressRegion: "Madrid",
      postalCode: "28003",
      addressCountry: "ES",
    },
    areaServed: "Madrid",
    sameAs: [BUSINESS.instagram, BUSINESS.facebook],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "16:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
