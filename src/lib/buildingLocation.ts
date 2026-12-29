/**
 * Location copy and links for a building page.
 *
 * A map block is shown only when both coordinates are real numbers. Missing
 * or non-finite values hide the whole section so the page never opens on an
 * empty grey box.
 */

export function hasBuildingCoordinates(
  latitude: number | null | undefined,
  longitude: number | null | undefined,
): latitude is number {
  return (
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude)
  );
}

function clean(value: string | null | undefined): string | null {
  const text = value?.replace(/\s+/g, " ").trim();
  return text ? text : null;
}

function includesIgnoreCase(haystack: string, needle: string): boolean {
  return haystack.toLowerCase().includes(needle.toLowerCase());
}

/**
 * Address first, then neighborhood, then city. Repeated fragments are dropped
 * so a Berlin address does not also print "Berlin" a second time.
 */
export function buildingPlaceLine(opts: {
  address?: string | null;
  neighborhood?: string | null;
  cityName?: string | null;
}): string | null {
  const address = clean(opts.address);
  const neighborhood = clean(opts.neighborhood);
  const city = clean(opts.cityName);
  const parts: string[] = [];

  if (address) parts.push(address);
  if (neighborhood && (!address || !includesIgnoreCase(address, neighborhood))) {
    parts.push(neighborhood);
  }
  if (city && !parts.some((part) => includesIgnoreCase(part, city))) {
    parts.push(city);
  }

  return parts.length ? parts.join(", ") : null;
}

export function atlasProjectHref(slug: string): string {
  return `/atlas?project=${encodeURIComponent(slug)}`;
}

export function googleMapsDirectionsUrl(latitude: number, longitude: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
}
