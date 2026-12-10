import { useId, useMemo, useState } from "react";
import { US_STATE_PATHS, US_STATE_VIEWBOX } from "@/data/reports/usStatePaths";

type Step = { label: string; color: string };

type Props = {
  fillFor: (fips: string) => string;
  labelFor: (fips: string) => string;
  steps: Step[];
  detail: (fips: string) => {
    title: string;
    lines: { label: string; value: string }[];
  } | null;
  title: string;
  /** id of the data table that lists the same figures */
  tableId?: string;
};

function pathBox(d: string) {
  const nums = d.match(/-?\d+(?:\.\d+)?/g);
  if (!nums) return null;
  const values = nums.map(Number);
  const xs = values.filter((_, i) => i % 2 === 0);
  const ys = values.filter((_, i) => i % 2 === 1);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const maxX = Math.max(...xs);
  const maxY = Math.max(...ys);
  const pad = Math.max(maxX - minX, maxY - minY) * 0.35 || 2;
  return {
    viewBox: `${minX - pad} ${minY - pad} ${maxX - minX + pad * 2} ${maxY - minY + pad * 2}`,
  };
}

/**
 * Sequential US choropleth. State geometry is an inline SVG (see
 * usStatePaths.mjs for the public-domain Census source). The District of
 * Columbia is drawn on the map and again as a callout, because the map
 * shape is only a few pixels wide.
 */
export default function StateChoropleth({ fillFor, labelFor, steps, detail, title, tableId }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const baseId = useId();
  const dc = useMemo(() => US_STATE_PATHS.find((state) => state.fips === "11"), []);
  const dcBox = useMemo(() => (dc ? pathBox(dc.d) : null), [dc]);
  const selected = active ? detail(active) : null;
  const [vx, vy, vw, vh] = US_STATE_VIEWBOX;

  const painted = useMemo(() => {
    const box = (d: string) => {
      const nums = d.match(/-?\d+(?:\.\d+)?/g);
      if (!nums) return 0;
      const values = nums.map(Number);
      const xs = values.filter((_, i) => i % 2 === 0);
      const ys = values.filter((_, i) => i % 2 === 1);
      return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys));
    };
    return [...US_STATE_PATHS].sort((a, b) => box(b.d) - box(a.d));
  }, []);
  const order = US_STATE_PATHS.map((state) => state.fips);
  const activate = (fips: string) => setActive(fips);
  const tabFips = active || order[0];

  const move = (from: string, delta: number) => {
    const index = order.indexOf(from);
    const next = order[(index + delta + order.length) % order.length];
    activate(next);
    requestAnimationFrame(() => {
      document.getElementById(`${baseId}-${next}`)?.focus();
    });
  };

  const shape = (fips: string, d: string) => (
    <path
      key={fips}
      id={`${baseId}-${fips}`}
      d={d}
      fill={fillFor(fips)}
      stroke={active === fips ? "#111110" : "#ffffff"}
      strokeWidth={active === fips ? 2.4 : 0.8}
      vectorEffect="non-scaling-stroke"
      tabIndex={tabFips === fips ? 0 : -1}
      role="button"
      aria-pressed={active === fips}
      aria-label={labelFor(fips)}
      onClick={() => activate(fips)}
      onFocus={() => activate(fips)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") activate(fips);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate(fips);
        } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          move(fips, 1);
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          move(fips, -1);
        }
      }}
    />
  );

  return (
    <figure className="report-map my-8 border border-ink/10 bg-paper-warm p-3 sm:p-5" aria-labelledby={`${baseId}-title`}>
      <figcaption id={`${baseId}-title`} className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft mb-3">
        {title}
      </figcaption>
      <div className="relative bg-paper">
        <svg
          viewBox={`${vx} ${vy} ${vw} ${vh}`}
          role="group"
          aria-label={title}
          className="w-full h-auto block"
        >
          {painted.map((state) => shape(state.fips, state.d))}
        </svg>
        {selected && (
          <div
            className="absolute left-2 top-2 z-10 hidden max-w-[min(240px,70%)] border border-ink/15 bg-paper px-3 py-2.5 shadow-sm pointer-events-none sm:block"
            aria-hidden="true"
          >
            <p className="font-display text-[18px] leading-tight text-ink">{selected.title}</p>
            <dl className="mt-1.5 space-y-0.5">
              {selected.lines.map((line) => (
                <div key={line.label} className="flex justify-between gap-3 text-[12px] leading-snug">
                  <dt className="text-ink-soft">{line.label}</dt>
                  <dd className="text-ink font-medium text-right">{line.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Salary legend">
          {steps.map((step) => (
            <li key={step.label} className="flex items-center gap-2 text-[11px] text-ink">
              <span className="inline-block h-3 w-5 border border-ink/20" style={{ background: step.color }} aria-hidden="true" />
              {step.label}
            </li>
          ))}
        </ul>
        {dc && dcBox && (
          <button
            type="button"
            className="flex items-center gap-2 self-start border border-ink/20 bg-paper px-2 py-1.5 text-left hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            aria-pressed={active === "11"}
            aria-label={labelFor("11")}
            onClick={() => activate("11")}
          >
            <svg viewBox={dcBox.viewBox} className="h-10 w-10 shrink-0" aria-hidden="true">
              <path d={dc.d} fill={fillFor("11")} stroke="#111110" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
            </svg>
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-accent-terra">D.C.</span>
              <span className="block font-display text-[14px] leading-tight text-ink">District of Columbia</span>
            </span>
          </button>
        )}
      </div>

      <div className="mt-4 min-h-[4.5rem] border-t border-ink/10 pt-3" aria-live="polite">
        {selected ? (
          <>
            <p className="font-display text-[20px] text-ink">{selected.title}</p>
            <dl className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
              {selected.lines.map((line) => (
                <div key={line.label} className="flex justify-between gap-3 border-b border-ink/10 py-1 text-[13px]">
                  <dt className="text-ink-soft">{line.label}</dt>
                  <dd className="text-ink">{line.value}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p className="text-[13px] text-ink-soft">
            Select a state, or the District of Columbia callout. Keyboard users can tab through the states.
            {tableId ? (
              <>
                {" "}
                <a href={`#${tableId}`} className="underline underline-offset-2">The table lists every figure.</a>
              </>
            ) : null}
          </p>
        )}
      </div>
    </figure>
  );
}
