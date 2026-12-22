import competitors from "./competitors.js";
import regions from "./regions.js";

/** One comparison page per competitor, per country. */
export default competitors.flatMap((competitor) =>
  regions.map((region) => ({ competitor, region })),
);
