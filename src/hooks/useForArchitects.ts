import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { FOR_ARCHITECTS_DEFAULTS, mergeForArchitects, type ForArchitectsContent } from "@/lib/forArchitects";

type PagesResult = { data: { content?: Partial<ForArchitectsContent> } | null; error: { message: string } | null };

function pagesQuery() {
  return (supabase as unknown as {
    from(table: string): {
      select(columns: string): {
        eq(column: string, value: string): { maybeSingle(): Promise<PagesResult> };
      };
    };
  }).from("site_pages");
}

/**
 * Tools and resources can be replaced from site_pages key `for_architects`.
 * Until that row exists, the published defaults are what the page shows,
 * including in the first paint, so the list is never empty while a fetch runs.
 */
let cached: ForArchitectsContent | null = null;
let inflight: Promise<ForArchitectsContent> | null = null;

function load(): Promise<ForArchitectsContent> {
  if (cached) return Promise.resolve(cached);
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      const { data, error } = await pagesQuery().select("content").eq("key", "for_architects").maybeSingle();
      const merged = !error && data?.content ? mergeForArchitects(data.content) : FOR_ARCHITECTS_DEFAULTS;
      cached = merged;
      return merged;
    } catch {
      cached = FOR_ARCHITECTS_DEFAULTS;
      return FOR_ARCHITECTS_DEFAULTS;
    } finally {
      inflight = null;
    }
  })();
  return inflight;
}

export function useForArchitects(): ForArchitectsContent {
  const [content, setContent] = useState<ForArchitectsContent>(cached || FOR_ARCHITECTS_DEFAULTS);
  useEffect(() => {
    let cancelled = false;
    load().then((next) => {
      if (!cancelled) setContent(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return content;
}
