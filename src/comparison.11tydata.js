import { fillCopy } from "../lib/regions.js";
import { structuredData } from "../lib/structured-data.js";

export default {
  layout: "layouts/base.njk",
  pagination: { data: "comparisonPages", size: 1, alias: "entry" },
  permalink: "/{{ entry.region.code }}/{{ entry.competitor.slug }}/index.html",
  eleventyComputed: {
    region: ({ entry }) => entry.region,
    competitor: ({ entry }) => entry.competitor,
    pagePath: ({ entry }) => `/${entry.competitor.slug}/`,
    title: ({ entry: { region, competitor } }) =>
      competitor.title + (region.isDefault ? "" : ` | ${region.name}`),
    description: ({ entry: { region, competitor } }) =>
      fillCopy(competitor.description, region, competitor),
    jsonLd: ({ entry: { region, competitor }, faqs }) =>
      structuredData({ region, competitor, faqs: faqs.comparison }),
  },
};
