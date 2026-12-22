import regions from "./src/_data/regions.js";
import { fillCopy, formatPrice, regionPath } from "./lib/regions.js";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/static": "/", "src/assets": "/assets" });

  eleventyConfig.addFilter("price", formatPrice);
  eleventyConfig.addFilter("regionPath", regionPath);
  eleventyConfig.addFilter("fillCopy", fillCopy);

  // Vercel detects the country in production (see vercel.json). Locally, set
  // COUNTRY to simulate a visitor: `COUNTRY=PH npm start`. As in production,
  // an unlisted or missing country gets the default region.
  const country = process.env.COUNTRY?.toLowerCase();
  const visitorRegion =
    regions.find((region) => region.code === country) ??
    regions.find((region) => region.isDefault);

  eleventyConfig.setServerOptions({
    middleware: [
      (req, _res, next) => {
        req.url = req.url.replace(/^\/([a-z-]+-alternative\/)?(?=$|\?)/, `/${visitorRegion.code}/$1`);
        next();
      },
    ],
  });

  return {
    dir: { input: "src", output: "dist" },
    htmlTemplateEngine: "njk",
  };
}
