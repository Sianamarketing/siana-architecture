import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import EditorialButton from "@/components/site/EditorialButton";
import { formatCoord } from "@/lib/buildingEntry";
import {
  atlasProjectHref,
  buildingPlaceLine,
  googleMapsDirectionsUrl,
  hasBuildingCoordinates,
} from "@/lib/buildingLocation";
import { buildTeardropMarkerElement } from "@/lib/mapMarkers";
import { getMapboxToken } from "@/lib/mapbox";

const serif = "'Adobe Garamond Pro', 'EB Garamond', Garamond, Georgia, serif";

export interface BuildingLocationMapProps {
  name: string;
  slug: string;
  latitude: number | null;
  longitude: number | null;
  address?: string | null;
  neighborhood?: string | null;
  cityName?: string | null;
}

/**
 * Interactive location map for a building page.
 *
 * Uses the same Mapbox light basemap and terracotta pin as the Atlas and the
 * city pages. If the building has no coordinates, the whole block is omitted.
 */
export default function BuildingLocationMap({
  name,
  slug,
  latitude,
  longitude,
  address,
  neighborhood,
  cityName,
}: BuildingLocationMapProps) {
  const container = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [failed, setFailed] = useState(false);
  const token = getMapboxToken();
  const located = hasBuildingCoordinates(latitude, longitude);
  const place = buildingPlaceLine({ address, neighborhood, cityName });

  useEffect(() => {
    if (!located || !token || !container.current || mapRef.current) return;
    mapboxgl.accessToken = token;
    try {
      const map = new mapboxgl.Map({
        container: container.current,
        style: "mapbox://styles/mapbox/light-v11",
        center: [longitude as number, latitude as number],
        zoom: 15,
        attributionControl: false,
        // The page itself scrolls. Wheel zoom would trap the reader.
        scrollZoom: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
      });
      map.touchZoomRotate.disableRotation();
      map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right");
      mapRef.current = map;

      map.on("load", () => {
        new mapboxgl.Marker({ element: buildTeardropMarkerElement(), anchor: "bottom" })
          .setLngLat([longitude as number, latitude as number])
          .addTo(map);
        map.resize();
      });

      const observer = new ResizeObserver(() => map.resize());
      observer.observe(container.current);
      map.once("remove", () => observer.disconnect());
    } catch (error) {
      console.error("Building location map failed to initialise", error);
      setFailed(true);
    }
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [located, token, latitude, longitude]);

  if (!located) return null;

  const showCanvas = Boolean(token) && !failed;

  return (
    <div>
      {place && (
        <p
          className="text-ink mb-6 max-w-[40rem]"
          style={{ fontFamily: serif, fontWeight: 400, fontSize: "clamp(1.15rem, 2vw, 1.4rem)", lineHeight: 1.4 }}
        >
          {place}
        </p>
      )}

      {showCanvas && (
        <div
          className="relative w-full bg-paper-mid"
          style={{ height: "clamp(280px, 46vh, 480px)" }}
        >
          <div
            ref={container}
            className="absolute inset-0"
            role="img"
            aria-label={`Map showing ${name}`}
          />
        </div>
      )}

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <p className="font-mono uppercase text-warm-gray" style={{ fontSize: 11, letterSpacing: "0.14em" }}>
          {formatCoord(latitude as number, longitude as number)}
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <EditorialButton to={atlasProjectHref(slug)} arrow>
            Open in the map
          </EditorialButton>
          <EditorialButton
            href={googleMapsDirectionsUrl(latitude as number, longitude as number)}
            target="_blank"
            variant="muted"
            arrow
          >
            Directions
          </EditorialButton>
        </div>
      </div>
    </div>
  );
}
