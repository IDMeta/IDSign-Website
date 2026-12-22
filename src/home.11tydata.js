import { fillCopy } from "../lib/regions.js";
import { structuredData } from "../lib/structured-data.js";

const description =
  "Legally binding e-signatures from {starterAnnual} per user a month, with optional signer checks against ID, face and government sources. A DocuSign, Adobe Sign, Zoho Sign and PandaDoc alternative for {country}.";

export default {
  layout: "layouts/base.njk",
  pagination: { data: "regions", size: 1, alias: "region" },
  permalink: "/{{ region.code }}/index.html",
  pagePath: "/",
  isHome: true,
  eleventyComputed: {
    title: ({ region }) =>
      "IDsign | E-signature software with ID verification" +
      (region.isDefault ? "" : ` | ${region.name}`),
    description: ({ region }) => fillCopy(description, region),
    jsonLd: ({ region, faqs }) => structuredData({ region, faqs: faqs.home }),
  },
};
