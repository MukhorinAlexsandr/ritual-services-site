import { SITE_URL, PHONES, CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

/** JSON-LD LocalBusiness — помогает Яндексу и Google показывать сайт в локальном поиске */
export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "Ритуальный сервис Ревда",
    description:
      "Ритуальные услуги в Ревде и Свердловской области. Организация похорон, кремация, траурный зал, ритуальные товары. Круглосуточно. Прозрачные цены.",
    url: SITE_URL,
    telephone: PHONES.map((p) => `+${p.raw}`),
    email: CONTACT_EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Азина, 86",
      addressLocality: "Ревда",
      addressRegion: "Свердловская область",
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 56.803,
      longitude: 59.928,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "15:00",
      },
    ],
    priceRange: "$$",
    areaServed: [
      { "@type": "City", name: "Ревда" },
      { "@type": "AdministrativeArea", name: "Свердловская область" },
    ],
    serviceType: [
      "Организация похорон",
      "Кремация",
      "Ритуальные услуги",
      "Траурный зал",
      "Ритуальные товары",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
