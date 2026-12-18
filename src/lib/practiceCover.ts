import { COVER_ALT as ARE_COVER_ALT, REPORT_SLUG as ARE_SLUG } from "@/lib/arePassRatesReport.mjs";
import { COVER_ALT as PERMITS_COVER_ALT, REPORT_SLUG as PERMITS_SLUG } from "@/lib/buildingPermitsReport.mjs";
import { CHART_COVER_ALT as DEC18_CHART_COVER_ALT } from "@/lib/dec18MetricReports.mjs";
import { COVER_ALT as LANDSCAPE_COVER_ALT, REPORT_SLUG as LANDSCAPE_SLUG } from "@/lib/landscapeSalaryReport.mjs";
import { CHART_COVER_ALT as METRIC_CHART_COVER_ALT } from "@/lib/weeklyMetricReports.mjs";

export const ARE_PASS_RATES_COVER_ALT: string = ARE_COVER_ALT;

/**
 * 16:9 chart covers. object-contain so axis labels and value labels are not cropped.
 * Other practice photos keep their existing crop.
 */
const CHART_COVER_ALT: Record<string, string> = {
  [ARE_SLUG]: ARE_COVER_ALT,
  [LANDSCAPE_SLUG]: LANDSCAPE_COVER_ALT,
  [PERMITS_SLUG]: PERMITS_COVER_ALT,
  ...METRIC_CHART_COVER_ALT,
  ...DEC18_CHART_COVER_ALT,
};

export function isArePassRatesCover(slug: string | null | undefined) {
  return typeof slug === "string" && Object.prototype.hasOwnProperty.call(CHART_COVER_ALT, slug);
}

export function practiceImageAlt(slug: string | null | undefined, title: string) {
  if (slug && Object.prototype.hasOwnProperty.call(CHART_COVER_ALT, slug)) return CHART_COVER_ALT[slug];
  return title;
}
