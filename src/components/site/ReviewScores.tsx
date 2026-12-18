import type { ReviewScores as ReviewScoresData } from "@/lib/buildingEntry";

const serif = "'Adobe Garamond Pro', 'EB Garamond', Garamond, Georgia, serif";

export default function ReviewScores({ scores }: { scores: ReviewScoresData }) {
  return (
    <div>
      {scores.standoutLabel && (
        <p
          className="inline-block mb-8 text-ink border border-ink/20 px-3 py-1.5"
          style={{ fontFamily: serif, fontStyle: "italic", fontSize: 18, lineHeight: 1.3 }}
        >
          Standout: {scores.standoutLabel}
        </p>
      )}
      <ol className="space-y-7">
        {scores.categories.map((category) => (
          <li key={category.key}>
            <div className="flex items-baseline justify-between gap-6">
              <h3 className="text-ink" style={{ fontFamily: serif, fontWeight: 400, fontSize: "clamp(1.25rem, 2vw, 1.55rem)", lineHeight: 1.2 }}>
                {category.label}
              </h3>
              <p className="shrink-0 text-ink" style={{ fontFamily: serif, fontSize: "clamp(1.35rem, 2vw, 1.7rem)", lineHeight: 1 }}>
                {category.score}
                <span className="text-ink-soft" style={{ fontSize: "0.72em" }}> / 10</span>
              </p>
            </div>
            <div
              className="mt-3 h-[2px] bg-ink/10"
              role="meter"
              aria-label={`${category.label} score`}
              aria-valuemin={1}
              aria-valuemax={10}
              aria-valuenow={category.score}
            >
              <div className="h-[2px] bg-ink" style={{ width: `${category.score * 10}%` }} />
            </div>
            {category.why && (
              <p className="mt-3 font-body text-ink-soft text-[15px] leading-relaxed max-w-[42rem]">
                {category.why}
              </p>
            )}
          </li>
        ))}
      </ol>
      {scores.reviewedAt && (
        <p className="mt-8 font-body text-warm-gray text-[14px]">
          Reviewed {scores.reviewedAt}
        </p>
      )}
    </div>
  );
}
