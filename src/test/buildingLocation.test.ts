import { describe, expect, it } from "vitest";
import {
  atlasProjectHref,
  buildingPlaceLine,
  googleMapsDirectionsUrl,
  hasBuildingCoordinates,
} from "@/lib/buildingLocation";

describe("hasBuildingCoordinates", () => {
  it("accepts a real pair of coordinates", () => {
    expect(hasBuildingCoordinates(52.436778, 13.317075)).toBe(true);
    expect(hasBuildingCoordinates(0, 0)).toBe(true);
  });

  it("rejects missing or non-finite values", () => {
    expect(hasBuildingCoordinates(null, 13.3)).toBe(false);
    expect(hasBuildingCoordinates(52.4, null)).toBe(false);
    expect(hasBuildingCoordinates(undefined, undefined)).toBe(false);
    expect(hasBuildingCoordinates(Number.NaN, 13.3)).toBe(false);
    expect(hasBuildingCoordinates(52.4, Number.POSITIVE_INFINITY)).toBe(false);
  });
});

describe("buildingPlaceLine", () => {
  it("joins address, neighborhood, and city without repeating the city", () => {
    expect(
      buildingPlaceLine({
        address: "Krahmerstraße 6-12, 12207 Berlin",
        neighborhood: "Lichterfelde",
        cityName: "Berlin",
      }),
    ).toBe("Krahmerstraße 6-12, 12207 Berlin, Lichterfelde");
  });

  it("falls back to the city when there is no address", () => {
    expect(buildingPlaceLine({ cityName: "Munich" })).toBe("Munich");
  });

  it("returns null when nothing is known", () => {
    expect(buildingPlaceLine({})).toBeNull();
  });
});

describe("location links", () => {
  it("opens the atlas on the building slug", () => {
    expect(atlasProjectHref("maeusebunker")).toBe("/atlas?project=maeusebunker");
  });

  it("builds a Google Maps directions URL from the coordinates", () => {
    expect(googleMapsDirectionsUrl(52.436778, 13.317075)).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=52.436778,13.317075",
    );
  });

  it("keeps new location copy free of em dashes", () => {
    const copy = [
      buildingPlaceLine({
        address: "Krahmerstraße 6-12, 12207 Berlin",
        neighborhood: "Lichterfelde",
        cityName: "Berlin",
      }),
      atlasProjectHref("maeusebunker"),
      googleMapsDirectionsUrl(52.436778, 13.317075),
      "Where it stands",
      "Open in the map",
      "Directions",
    ].join(" ");
    expect(copy).not.toMatch(/—|&mdash;|&#8212;/);
  });
});
