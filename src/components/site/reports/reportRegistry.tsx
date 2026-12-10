import { lazy, type ComponentType, type LazyExoticComponent } from "react";

/**
 * Charts that a Practice post can mount with [map:slug] or data-report="slug".
 * Add a JSON file under src/data/reports and a component here for the next one.
 */
export const REPORT_COMPONENTS: Record<string, LazyExoticComponent<ComponentType>> = {
  "architect-salary-by-state": lazy(() => import("@/components/site/reports/ArchitectSalaryMap")),
  "are-pass-rates-by-school": lazy(() => import("@/components/site/reports/ArePassRatesTable")),
};
