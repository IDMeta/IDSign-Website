import site from "../src/_data/site.js";
import { fillCopy, regionPath } from "./regions.js";

/** schema.org JSON-LD for a page. */
export function structuredData({ region, faqs, competitor }) {
  const homeUrl = `${site.url}${regionPath(region)}/`;
  const orgId = `${site.url}/#org`;
  const { starter, team } = region.prices;

  const graph = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: "IDmeta Group",
      url: "https://idmetagroup.com",
      brand: { "@type": "Brand", name: site.name },
    },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Electronic signature software",
      operatingSystem: "Web",
      url: homeUrl,
      description:
        "E-signature software with optional signer identity verification: ID document, liveness and face match, AML screening and government source checks.",
      publisher: { "@id": orgId },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: region.currency,
        lowPrice: starter.annual,
        highPrice: team.monthly,
        offerCount: 3,
        description: `Per user per month, excluding ${region.tax}. Identity checks billed per completed verification.`,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: fillCopy(faq.question, region, competitor),
        acceptedAnswer: {
          "@type": "Answer",
          text: fillCopy(faq.answer, region, competitor),
        },
      })),
    },
  ];

  if (competitor) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: homeUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: `${competitor.name} alternative`,
          item: `${homeUrl}${competitor.slug}/`,
        },
      ],
    });
  }

  // Escape "<" so copy can never close the surrounding <script> tag.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    .replaceAll("<", "\\u003c");
}
