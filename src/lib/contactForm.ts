export const CONTACT_REASONS = [
  { value: "submit", label: "Submit a project" },
  { value: "correction", label: "Correction to a page" },
  { value: "press", label: "Press or partnership" },
  { value: "other", label: "Other" },
] as const;

export type ContactReason = (typeof CONTACT_REASONS)[number]["value"];

export const CONTACT_REASON_VALUES = CONTACT_REASONS.map((reason) => reason.value);

export function isContactReason(value: string | null | undefined): value is ContactReason {
  return CONTACT_REASON_VALUES.includes(value as ContactReason);
}

export function reasonFromSearch(value: string | null | undefined): ContactReason | "" {
  if (!value) return "";
  const normalized = value.trim().toLowerCase();
  if (normalized === "submit" || normalized === "submit-a-project" || normalized === "project") {
    return "submit";
  }
  return isContactReason(normalized) ? normalized : "";
}

export function reasonLabel(value: string): string {
  return CONTACT_REASONS.find((reason) => reason.value === value)?.label || value;
}
