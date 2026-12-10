/**
 * Typed re-export. The implementation lives in articleToc.mjs so the
 * prerender script can import it without a TypeScript loader.
 */
export { ARTICLE_TOC_MIN, prepareArticleHeadings, slugifyHeading } from "./articleToc.mjs";

export type ArticleHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};
