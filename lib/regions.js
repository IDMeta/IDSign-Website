/** URL prefix for a region. The default region lives at the site root. */
export const regionPath = (region) => (region.isDefault ? "" : `/${region.code}`);

/** 1241 -> "₱1,241", 116000 -> "Rp116.000" */
export const formatPrice = (amount, region) =>
  region.symbol +
  String(amount).replace(/\B(?=(\d{3})+$)/g, region.thousandsSeparator);

/**
 * Replace {placeholders} in copy from src/_data. Throws on an unknown
 * placeholder so a typo fails the build instead of reaching the site.
 */
export function fillCopy(text, region, competitor) {
  const { starter, team } = region.prices;
  const values = {
    country: region.name,
    tax: region.tax,
    starterMonthly: formatPrice(starter.monthly, region),
    starterAnnual: formatPrice(starter.annual, region),
    teamMonthly: formatPrice(team.monthly, region),
    teamAnnual: formatPrice(team.annual, region),
    competitor: competitor?.name,
  };
  return text.replace(/\{(\w+)\}/g, (match, key) => {
    if (values[key] === undefined) {
      throw new Error(`Unknown placeholder ${match} in: "${text}"`);
    }
    return values[key];
  });
}
