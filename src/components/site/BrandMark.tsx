import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

const ACCESSIBLE_NAME = "Siana Architecture";

/**
 * SA monogram drawn as outlines (Instrument Serif italic, tightened so the
 * letters sit as one mark). Fill follows the link color, which is the ink
 * token everywhere this is used.
 */
const VIEWBOX = "0 0 107.75 109.23";
const S_PATH =
  "M23.7 101.23Q19.86 101.23 15.55 100.41Q11.23 99.59 7.47 98.15Q3.7 96.71 1.51 94.79Q0.82 94.11 0.62 93.42Q0.41 92.74 0.68 91.37L4.52 69.86Q4.93 67.4 6.71 67.4Q8.36 67.4 8.36 70.14L8.49 75.48Q8.77 86.99 12.47 92.05Q16.16 97.12 24.52 97.12Q32.19 97.12 37.26 91.58Q42.33 86.03 42.33 76.71Q42.33 70.68 39.04 64.11Q35.75 57.53 29.86 50.96Q22.88 43.15 19.52 36.71Q16.16 30.27 16.16 23.15Q16.16 17.53 18.9 12.26Q21.64 6.99 27.19 3.49Q32.74 0 41.37 0Q53.29 0 59.59 5.34Q61.51 6.85 60.96 9.86L57.12 29.86Q56.71 31.92 55.21 31.92Q53.7 31.92 53.42 29.59L53.29 26.71Q52.74 15.62 50.21 9.79Q47.67 3.97 40.14 3.97Q34.66 3.97 31.37 6.44Q28.08 8.9 26.58 12.53Q25.07 16.16 25.07 19.73Q25.07 23.7 26.16 27.33Q27.26 30.96 29.93 35Q32.6 39.04 37.26 44.79Q43.84 52.6 47.53 59.73Q51.23 66.85 51.23 73.56Q51.23 81.64 47.6 87.88Q43.97 94.11 37.81 97.67Q31.64 101.23 23.7 101.23Z";
const A_PATH =
  "M34.52 100Q32.88 100 32.88 98.63Q32.88 97.4 35.07 96.85L37.26 96.44Q40 95.89 41.99 93.77Q43.97 91.64 45.75 87.81L86.71 2.19Q87.4 0.82 88.08 0.41Q88.77 0 89.32 0Q90 0 90.48 0.41Q90.96 0.82 90.96 2.19L92.47 89.04Q92.6 92.88 93.42 94.32Q94.25 95.75 96.85 96.44L98.63 96.85Q100.27 97.26 100.27 98.49Q100.27 100 97.95 100H75.34Q73.56 100 73.56 98.63Q73.56 97.12 76.3 96.85L79.04 96.58Q81.37 96.3 82.26 95.07Q83.15 93.84 83.15 90.82L82.88 69.59Q82.88 66.03 79.18 66.03H64.52Q60.96 66.03 59.18 69.59L50.27 87.95Q46.58 95.75 52.74 96.58L54.66 96.85Q56.71 97.12 56.71 98.49Q56.71 100 54.38 100ZM65.07 61.92H80.41Q82.74 61.92 82.74 59.59L82.47 22.19H81.78L63.84 59.59Q63.29 60.55 63.7 61.23Q64.11 61.92 65.07 61.92Z";

function Monogram() {
  return (
    <>
      <svg
        viewBox={VIEWBOX}
        aria-hidden="true"
        fill="currentColor"
        className="inline-block align-middle"
        style={{ height: "0.9em", width: "auto" }}
      >
        <g transform="translate(3.47 4)">
          <path d={S_PATH} />
          <path d={A_PATH} />
        </g>
      </svg>
      <span className="sr-only">{ACCESSIBLE_NAME}</span>
    </>
  );
}

type BrandMarkProps = {
  to?: string;
  className?: string;
  style?: CSSProperties;
  /** `heading` for splash and login titles; otherwise a home link. */
  as?: "link" | "heading";
};

export default function BrandMark({ to = "/", className, style, as = "link" }: BrandMarkProps) {
  if (as === "heading") {
    return (
      <h1 className={className} style={style} aria-label={ACCESSIBLE_NAME}>
        <Monogram />
      </h1>
    );
  }

  return (
    <Link to={to} className={className} style={style} aria-label={ACCESSIBLE_NAME}>
      <Monogram />
    </Link>
  );
}
