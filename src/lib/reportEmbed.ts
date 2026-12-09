/**
 * Typed re-export. The implementation lives in reportEmbed.mjs so the
 * prerender script can import it without a TypeScript loader.
 */
export {
  REPORT_EMBED_SELECTOR,
  expandReportShortcodes,
  readReportSlug,
  reportSlugFromShortcode,
} from "./reportEmbed.mjs";
