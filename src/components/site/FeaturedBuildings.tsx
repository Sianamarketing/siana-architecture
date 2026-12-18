import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Reveal from "@/components/site/Reveal";
import { useHomeContent } from "@/hooks/useHomeContent";
import { parseReviewScores } from "@/lib/buildingEntry";
import { homeBuildingImage, selectHomeBuildings, type HomeBuilding } from "@/lib/homeBuildings";
import { sanitizeInline } from "@/lib/inlineHtml";

/**
 * Featured Buildings: editorial asymmetric grid.
 * Big left card spans 2 rows, 4 smaller cards in a 2x2 to the right.
 * Reviewed buildings surface first so daily batches replace placeholders.
 */
export default function FeaturedBuildings() {
  const [projects, setProjects] = useState<HomeBuilding[]>([]);
  const content = useHomeContent();

  useEffect(() => {
    (async () => {
      const withScores = await supabase
        .from("projects")
        .select("id, name, slug, cover_image_url, hero_image_url, featured, review_scores, updated_at, city:cities(name)")
        .eq("status", "published");
      const rows = withScores.error
        ? (await supabase
            .from("projects")
            .select("id, name, slug, cover_image_url, hero_image_url, featured, updated_at, city:cities(name)")
            .eq("status", "published")).data
        : withScores.data;
      if (rows) setProjects(selectHomeBuildings(rows as HomeBuilding[]));
    })();
  }, []);

  if (projects.length < 1) return null;

  const hero = projects[0];
  const rest = projects.slice(1, 5);
  const heroReview = parseReviewScores(hero.review_scores);

  return (
    <section
      className="bg-transparent py-16 md:py-24"
    >
      <Reveal
        className="mx-auto max-w-[1400px] px-6 lg:px-10"
        style={{ paddingBottom: "2.5rem" }}
      >
        <div className="text-center max-w-xl md:max-w-4xl mx-auto">
          <h2
            className="font-display-black text-ink [&_em]:italic"
            style={{ fontSize: "clamp(2rem, 3.7vw, 3.4rem)", lineHeight: 1.05 }}
            dangerouslySetInnerHTML={{ __html: sanitizeInline(content.buildings.headline) }}
          />
          <p
            className="font-mono text-ink-soft mt-7 mx-auto max-w-[460px] md:max-w-none [&_em]:italic [&_strong]:font-semibold"
            style={{ fontSize: 16, lineHeight: 1.7, letterSpacing: "0.01em" }}
            dangerouslySetInnerHTML={{ __html: sanitizeInline(content.buildings.description) }}
          />
        </div>
      </Reveal>

      <div
        className="mx-auto max-w-[1400px] px-6 lg:px-10 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-pl-6 lg:scroll-pl-10 md:grid md:grid-cols-[1.4fr_1fr_1fr] md:gap-2 md:overflow-visible md:snap-none"
        style={{ gridAutoRows: "minmax(240px, auto)" }}
      >
        <Reveal className="shrink-0 w-[82%] snap-start md:w-auto md:shrink md:row-span-2">
        <Link
          to={`/projects/${hero.slug}`}
          className="group relative overflow-hidden bg-paper-mid block h-full lift"
          style={{ borderRadius: 0, minHeight: 500 }}
        >
          <img
            src={homeBuildingImage(hero) || ""}
            alt={hero.name}
            className="photo-thumb w-full h-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute bottom-0 left-0 right-0 pt-[2.2rem] px-[1.2rem] pb-[1rem]"
            style={{
              background: "linear-gradient(transparent, rgba(17,17,16,0.9))",
              borderRadius: 0,
            }}
          >
            {hero.city?.name && (
              <p
                className="font-mono uppercase mb-2 font-semibold text-[12px]"
                style={{ letterSpacing: "0.18em", color: "#ffffff" }}
              >
                {hero.city.name}
              </p>
            )}
            <h3 className="font-display text-white text-[1.3rem]" style={{ letterSpacing: "-0.01em" }}>
              {hero.name}
            </h3>
            {heroReview?.standoutLabel && (
              <p className="mt-2 text-white/85" style={{ fontFamily: "'Adobe Garamond Pro', 'EB Garamond', Garamond, Georgia, serif", fontStyle: "italic", fontSize: 15 }}>
                Standout: {heroReview.standoutLabel}
              </p>
            )}
          </div>
        </Link>
        </Reveal>

        {rest.map((p, i) => {
          const review = parseReviewScores(p.review_scores);
          return (
          <Reveal key={p.id} delay={120 + i * 110} className="shrink-0 w-[82%] snap-start md:w-auto md:shrink">
          <Link
            to={`/projects/${p.slug}`}
            className="group relative overflow-hidden bg-paper-mid block h-full lift"
            style={{ borderRadius: 0, minHeight: 240 }}
          >
            <img
              src={homeBuildingImage(p) || ""}
              alt={p.name}
              className="photo-thumb w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{
                padding: "2.2rem 1.2rem 1rem",
                background: "linear-gradient(transparent, rgba(17,17,16,0.9))",
                borderRadius: 0,
              }}
            >
              {p.city?.name && (
                <p
                  className="font-mono uppercase mb-1.5 font-medium"
                  style={{ fontSize: "12px", letterSpacing: "0.16em", color: "#ffffff" }}
                >
                  {p.city.name}
                </p>
              )}
              <h3 className="font-display text-white" style={{ fontSize: "1.3rem", letterSpacing: "-0.01em" }}>
                {p.name}
              </h3>
              {review?.standoutLabel && (
                <p className="mt-1.5 text-white/85" style={{ fontFamily: "'Adobe Garamond Pro', 'EB Garamond', Garamond, Georgia, serif", fontStyle: "italic", fontSize: 14 }}>
                  Standout: {review.standoutLabel}
                </p>
              )}
            </div>
          </Link>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}
