/**
 * Countries and their pricing. THIS IS THE ONLY PLACE PRICES LIVE.
 *
 * - The region with `isDefault` is what visitors from any unlisted country see.
 * - Prices are plain numbers per user / month; formatting is applied at build.
 * - When adding or removing a country, also update `rewrites` in vercel.json
 *   (`npm test` fails if the two disagree).
 */
export default [
  {
    code: "au",
    isDefault: true,
    name: "Australia",
    locale: "en-AU",
    currency: "AUD",
    symbol: "A$",
    thousandsSeparator: ",",
    tax: "GST",
    annualSavingPercent: 20,
    prices: {
      starter: { monthly: 22, annual: 17 },
      team: { monthly: 40, annual: 32 },
    },
  },
  {
    code: "my",
    name: "Malaysia",
    locale: "en-MY",
    currency: "MYR",
    symbol: "RM",
    thousandsSeparator: ",",
    tax: "SST",
    annualSavingPercent: 20,
    prices: {
      starter: { monthly: 44, annual: 35 },
      team: { monthly: 86, annual: 68 },
    },
  },
  {
    code: "id",
    name: "Indonesia",
    locale: "en-ID",
    currency: "IDR",
    symbol: "Rp",
    thousandsSeparator: ".",
    tax: "PPN",
    annualSavingPercent: 18,
    prices: {
      starter: { monthly: 143000, annual: 116000 },
      team: { monthly: 242000, annual: 197000 },
    },
  },
  {
    code: "ph",
    name: "Philippines",
    locale: "en-PH",
    currency: "PHP",
    symbol: "₱",
    thousandsSeparator: ",",
    tax: "VAT",
    annualSavingPercent: 20,
    prices: {
      starter: { monthly: 674, annual: 539 },
      team: { monthly: 1241, annual: 989 },
    },
  },
  {
    code: "sg",
    name: "Singapore",
    locale: "en-SG",
    currency: "SGD",
    symbol: "S$",
    thousandsSeparator: ",",
    tax: "GST",
    annualSavingPercent: 20,
    prices: {
      starter: { monthly: 20, annual: 16 },
      team: { monthly: 38, annual: 30 },
    },
  },
];
