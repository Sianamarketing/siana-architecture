import { COVER_ALT, REPORT_SLUG } from "@/lib/arePassRatesReport.mjs";

export const ARE_PASS_RATES_COVER_ALT: string = COVER_ALT;

/** The ARE chart is 16:9. Other practice photos keep their existing crop. */
export function isArePassRatesCover(slug: string | null | undefined) {
  return slug === REPORT_SLUG;
}

export function practiceImageAlt(slug: string | null | undefined, title: string) {
  return isArePassRatesCover(slug) ? ARE_PASS_RATES_COVER_ALT : title;
}
