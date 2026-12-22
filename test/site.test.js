// Runs against dist/ (npm test builds first).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import competitors from "../src/_data/competitors.js";
import regions from "../src/_data/regions.js";
import { formatPrice } from "../lib/regions.js";

const { rewrites } = JSON.parse(readFileSync("vercel.json", "utf8"));
const defaultRegion = regions.find((region) => region.isDefault);
const countryOf = (rewrite) => rewrite.has?.[0].value;

/** Destination for an un-prefixed page; first matching rewrite wins. */
function resolve(country, slug) {
  const isPage = (rewrite) => rewrite.source !== "/";
  const match = rewrites.find(
    (rewrite) =>
      isPage(rewrite) === Boolean(slug) &&
      (!rewrite.has || countryOf(rewrite) === country),
  );
  return match?.destination.replace(":page", slug);
}

test("there is exactly one default region", () => {
  assert.equal(regions.filter((region) => region.isDefault).length, 1);
});

test("every country is routed to its own pages", () => {
  for (const region of regions) {
    const country = region.code.toUpperCase();
    assert.equal(resolve(country), `/${region.code}/index.html`);
    for (const { slug } of competitors) {
      assert.equal(resolve(country, slug), `/${region.code}/${slug}/index.html`);
    }
  }
});

test("unlisted and unknown countries get the default region", () => {
  for (const country of ["US", "NZ", undefined]) {
    assert.equal(resolve(country), `/${defaultRegion.code}/index.html`);
  }
});

test("vercel.json has no countries missing from regions.js", () => {
  const codes = regions.map((region) => region.code.toUpperCase());
  for (const country of rewrites.map(countryOf).filter(Boolean)) {
    assert.ok(codes.includes(country), `${country} is not in regions.js`);
  }
});

test("un-prefixed pages are not built, as files would override the rewrites", () => {
  assert.ok(!existsSync("dist/index.html"));
  for (const { slug } of competitors) {
    assert.match(slug, /^[a-z-]+-alternative$/);
    assert.ok(!existsSync(`dist/${slug}`));
  }
});

test("every page shows its own country's prices and no other's", () => {
  for (const region of regions) {
    for (const slug of ["", ...competitors.map((competitor) => competitor.slug)]) {
      const html = readFileSync(`dist/${region.code}/${slug}/index.html`, "utf8");
      const { starter, team } = region.prices;
      for (const amount of [starter.monthly, starter.annual, team.monthly, team.annual]) {
        assert.ok(html.includes(formatPrice(amount, region)), `${region.code}/${slug}`);
      }
      for (const other of regions.filter((item) => item !== region)) {
        const price = formatPrice(other.prices.starter.annual, other);
        assert.ok(!html.includes(price), `${region.code}/${slug} shows ${price}`);
      }
    }
  }
});
