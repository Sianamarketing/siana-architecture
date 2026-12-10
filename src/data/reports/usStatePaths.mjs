/**
 * US state boundaries as SVG path data, including the District of Columbia.
 *
 * Geometry is from the U.S. Census Bureau cartographic boundary files, which
 * are public domain. It was simplified to 1:10,000,000 and projected to
 * Albers USA by the us-atlas project (ISC License):
 * https://github.com/topojson/us-atlas
 * File: states-albers-10m.json from us-atlas@3.0.1.
 *
 * Paths are precomputed so a report can draw a choropleth without a map library.
 */
import paths from "./usStatePaths.json" with { type: "json" };

export const US_STATE_VIEWBOX = paths.viewBox;
export const US_STATE_PATHS = paths.states;
