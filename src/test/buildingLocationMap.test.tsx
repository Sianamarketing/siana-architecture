import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BuildingLocationMap from "@/components/site/BuildingLocationMap";

vi.mock("mapbox-gl", () => {
  class Map {
    touchZoomRotate = { disableRotation() {} };
    on() {
      return this;
    }
    once() {
      return this;
    }
    addControl() {
      return this;
    }
    resize() {}
    remove() {}
  }
  class Marker {
    setLngLat() {
      return this;
    }
    addTo() {
      return this;
    }
  }
  class NavigationControl {}
  return {
    default: {
      Map,
      Marker,
      NavigationControl,
      accessToken: "",
    },
  };
});

vi.mock("@/lib/mapbox", () => ({
  getMapboxToken: () => "pk.test-token",
}));

if (!("ResizeObserver" in globalThis)) {
  class NoopResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = NoopResizeObserver as unknown as typeof ResizeObserver;
}

function renderMap(props: Partial<Parameters<typeof BuildingLocationMap>[0]> = {}) {
  return render(
    <MemoryRouter>
      <BuildingLocationMap
        name="Mäusebunker"
        slug="maeusebunker"
        latitude={52.436778}
        longitude={13.317075}
        address="Krahmerstraße 6-12, 12207 Berlin"
        neighborhood="Lichterfelde"
        cityName="Berlin"
        {...props}
      />
    </MemoryRouter>,
  );
}

describe("BuildingLocationMap", () => {
  it("omits the block when the building has no coordinates", () => {
    const { container } = renderMap({ latitude: null, longitude: null });
    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByText("Open in the map")).toBeNull();
  });

  it("shows the place, the atlas link, and directions when coordinates exist", () => {
    renderMap();
    expect(screen.getByText("Krahmerstraße 6-12, 12207 Berlin, Lichterfelde")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Map showing Mäusebunker" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Open in the map/i })).toHaveAttribute(
      "href",
      "/atlas?project=maeusebunker",
    );
    expect(screen.getByRole("link", { name: /Directions/i })).toHaveAttribute(
      "href",
      "https://www.google.com/maps/dir/?api=1&destination=52.436778,13.317075",
    );
    expect(screen.getByText("52.436778° N, 13.317075° E")).toBeInTheDocument();
  });
});
