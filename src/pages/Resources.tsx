import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import SiteLayout from "@/components/site/SiteLayout";
import SEO from "@/components/site/SEO";
import { localReportPosts } from "@/lib/localReports";
import { NEWS_CATEGORY, practiceCategoryRedirect, practiceNewsActive } from "@/lib/practiceNews";
import { isArePassRatesCover, practiceImageAlt } from "@/lib/practiceCover";

interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  author: string | null;
  hero_image_url: string | null;
  published_at: string | null;
}

function withLocalReports(remote: Post[]): Post[] {
  const slugs = new Set(remote.map((post) => post.slug));
  const extras = localReportPosts()
    .filter((post) => !slugs.has(post.slug))
    .map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      author: post.author,
      hero_image_url: post.hero_image_url,
      published_at: post.published_at,
    }));
  return [...remote, ...extras].sort((a, b) => (
    String(b.published_at || "").localeCompare(String(a.published_at || ""))
  ));
}

export default function Resources() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSlug = searchParams.get("category");
  const showingNews = practiceNewsActive(activeSlug);

  useEffect(() => {
    const redirect = practiceCategoryRedirect(activeSlug);
    if (!redirect) return;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (redirect === "news") next.set("category", "news");
      else next.delete("category");
      return next;
    }, { replace: true });
  }, [activeSlug, setSearchParams]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("posts")
        .select("id, slug, title, excerpt, category, author, hero_image_url, published_at")
        .eq("status", "published")
        .order("published_at", { ascending: false });
      setPosts(withLocalReports(data || []));
      setLoading(false);
    })();
  }, []);

  const filteredPosts = showingNews
    ? posts.filter((post) => post.category === NEWS_CATEGORY)
    : posts;

  const featured = filteredPosts[0];
  const rest = filteredPosts.slice(1);

  const setCategory = (cat: "news" | null) => {
    const next = new URLSearchParams(searchParams);
    if (!cat) next.delete("category");
    else next.set("category", cat);
    setSearchParams(next);
  };

  return (
    <SiteLayout>
      <SEO
        title={showingNews ? "News - Practice - Siana Architecture" : "Practice - Siana Architecture"}
        description="Essays, field notes and practical guides for architecture, engineering and construction firms."
      />

      {/* Editorial header — title sits at the top, categories form a calm
          inline row directly beneath it. No fixed bar, no auto-hide. */}
      <div
        className="pb-24 md:pb-32 mx-auto max-w-[1280px] px-6 lg:px-10"
        style={{ paddingTop: 76 + 80 }}
      >
        <div className="text-center mb-14 md:mb-20">
          <p
            className="font-mono uppercase text-ink-soft mb-4"
            style={{ fontSize: 12, letterSpacing: "0.22em" }}
          >
            {showingNews ? "Category" : "Practice"}
          </p>
          <h1
            className="font-garamond text-black"
            style={{
              fontWeight: 400,
              fontSize: "clamp(40px, 6vw, 80px)",
              lineHeight: 1,
              letterSpacing: "-0.01em",
            }}
          >
            {showingNews ? "News" : "All"}
          </h1>

          {/* Inline category row — sits below the title as part of the
              editorial header. "All" toggles the active filter off. */}
          <nav
            aria-label="Practice categories"
            className="mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 pt-6"
            style={{ borderTop: "1px solid hsl(var(--paper-mid))" }}
          >
            <button
              onClick={() => setCategory(null)}
              className="font-mono uppercase transition-opacity hover:opacity-70"
              style={{
                fontSize: 12,
                letterSpacing: "0.22em",
                fontWeight: !showingNews ? 700 : 500,
                color: "hsl(var(--ink))",
                borderBottom: !showingNews ? "1px solid hsl(var(--ink))" : "1px solid transparent",
                paddingBottom: 3,
              }}
            >
              All
            </button>
            <button
              onClick={() => setCategory(showingNews ? null : "news")}
              className="font-mono uppercase transition-opacity hover:opacity-70"
              style={{
                fontSize: 12,
                letterSpacing: "0.22em",
                fontWeight: showingNews ? 700 : 500,
                color: showingNews ? "hsl(var(--ink))" : "hsl(var(--ink-soft))",
                borderBottom: showingNews ? "1px solid hsl(var(--ink))" : "1px solid transparent",
                paddingBottom: 3,
              }}
            >
              News
            </button>
          </nav>
        </div>

        {loading ? (
          <p className="text-ink-soft text-[13px] font-medium tracking-[0.16em] uppercase text-center">
            Loading…
          </p>
        ) : filteredPosts.length === 0 ? (
          <p className="text-ink-soft text-[13px] font-medium tracking-[0.16em] uppercase text-center">
            No entries in this category yet.
          </p>
        ) : (
          <>
            {/* Featured — large image left, copy right */}
            {featured && (
              <Link
                to={`/practice/${featured.slug}`}
                className={`${featured.hero_image_url ? "grid grid-cols-1 md:grid-cols-2" : "block"} mb-20 md:mb-28 group`}
              >
                {featured.hero_image_url && (
                  isArePassRatesCover(featured.slug) ? (
                    <div className="flex items-center bg-[#F4F4F4]">
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={featured.hero_image_url}
                          alt={practiceImageAlt(featured.slug, featured.title)}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[4/5] md:aspect-auto overflow-hidden bg-stone">
                      <img
                        src={featured.hero_image_url}
                        alt={featured.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  )
                )}
                <div
                  className="flex flex-col justify-center px-8 md:px-14 py-12 md:py-20"
                  style={{ background: "#F4F4F4" }}
                >
                  {featured.category && (
                    <p
                      className="font-mono uppercase text-ink-soft mb-6"
                      style={{ fontSize: 12, letterSpacing: "0.22em", fontWeight: 600 }}
                    >
                      {featured.category}
                    </p>
                  )}
                  <h2
                    className="font-garamond text-black mb-6 group-hover:opacity-70 transition-opacity"
                    style={{
                      fontWeight: 400,
                      fontSize: "clamp(28px, 3.6vw, 46px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.005em",
                    }}
                  >
                    {featured.title}
                  </h2>
                  {featured.excerpt && (
                    <p
                      className="font-garamond text-ink-soft mb-8 max-w-[480px]"
                      style={{ fontSize: 17, lineHeight: 1.6 }}
                    >
                      {featured.excerpt}
                    </p>
                  )}
                  <span
                    className="inline-flex items-center gap-3 font-mono uppercase border hairline px-6 py-3 self-start group-hover:bg-ink group-hover:text-background transition-colors"
                    style={{ fontSize: 12, letterSpacing: "0.22em", fontWeight: 600 }}
                  >
                    Read more →
                  </span>
                </div>
              </Link>
            )}

            {/* Rest grid */}
            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-16 border-t hairline pt-16">
                {rest.map((p) => (
                  <Link key={p.id} to={`/practice/${p.slug}`} className="group block">
                    {p.hero_image_url && (
                      isArePassRatesCover(p.slug) ? (
                        <div className="aspect-[16/9] overflow-hidden bg-[#F4F4F4] mb-5">
                          <img
                            src={p.hero_image_url}
                            alt={practiceImageAlt(p.slug, p.title)}
                            className="w-full h-full object-contain"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[4/3] overflow-hidden bg-stone mb-5">
                          <img
                            src={p.hero_image_url}
                            alt={p.title}
                            className="photo-thumb w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        </div>
                      )
                    )}
                    {p.category && (
                      <p
                        className="font-mono uppercase text-ink-soft mb-3"
                        style={{ fontSize: 11, letterSpacing: "0.2em", fontWeight: 600 }}
                      >
                        {p.category}
                      </p>
                    )}
                    <h3
                      className="font-garamond text-black leading-tight mb-3 group-hover:opacity-60 transition-opacity"
                      style={{ fontWeight: 400, fontSize: 22, letterSpacing: "-0.005em", lineHeight: 1.2 }}
                    >
                      {p.title}
                    </h3>
                    {p.excerpt && (
                      <p className="text-[14px] text-ink-soft line-clamp-3 leading-[1.6]">
                        {p.excerpt}
                      </p>
                    )}
                    {p.published_at && (
                      <p
                        className="font-mono uppercase text-ink-soft mt-4"
                        style={{ fontSize: 11, letterSpacing: "0.18em" }}
                      >
                        {new Date(p.published_at).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </SiteLayout>
  );
}
