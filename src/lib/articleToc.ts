/**
 * Typed re-export. The implementation lives in articleToc.mjs so the
 * prerender script can import it without a TypeScript loader.
 */
export { ARTICLE_TOC_MIN, pickActiveHeading, prepareArticleHeadings, slugifyHeading, tocHeadings } from "./articleToc.mjs";

export type ArticleHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};
