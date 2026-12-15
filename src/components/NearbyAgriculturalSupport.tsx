"use client";

import { useEffect, useState } from "react";

type SupportPlace = {
  id: number;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  address: string;
};

type OverpassElement = {
  id: number;
  type: string;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

export default function NearbyAgriculturalSupport({
  latitude,
  longitude,
}: {
  latitude: number;
  longitude: number;
}) {
  const [places, setPlaces] = useState<SupportPlace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function findSupport() {
      setLoading(true);
      setError("");
      setPlaces([]);

      try {
        const query = `
          [out:json][timeout:20];
          (
            nwr(around:15000,${latitude},${longitude})["office"="agricultural"];
            nwr(around:15000,${latitude},${longitude})["government"="agriculture"];
          );
          out center tags;
        `;

        const response = await fetch(
          "https://overpass-api.de/api/interpreter",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: `data=${encodeURIComponent(query)}`,
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Agricultural support search is temporarily unavailable.");
        }

        const data: { elements?: OverpassElement[] } =
          await response.json();

        const results = (data.elements || [])
          .map((item) => {
            const lat = item.lat ?? item.center?.lat;
            const lon = item.lon ?? item.center?.lon;
            const tags = item.tags || {};

            if (
              !Number.isFinite(lat) ||
              !Number.isFinite(lon) ||
              !tags.name
            ) {
              return null;
            }

            return {
              id: item.id,
              name: tags.name,
              type:
                tags.office === "agricultural"
                  ? "Agricultural office"
                  : "Agricultural government service",
              latitude: lat as number,
              longitude: lon as number,
              address: [
                tags["addr:street"],
                tags["addr:city"],
                tags["addr:district"],
                tags["addr:country"],
              ]
                .filter(Boolean)
                .join(", "),
            };
          })
          .filter((item): item is SupportPlace => item !== null)
          .slice(0, 10);

        setPlaces(results);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to find agricultural support locations."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    if (
      Number.isFinite(latitude) &&
      Number.isFinite(longitude)
    ) {
      findSupport();
    }

    return () => controller.abort();
  }, [latitude, longitude]);

  return (
    <section className="mt-8 space-y-5 rounded-3xl border border-purple-200 bg-white p-5 shadow-sm md:p-7">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-700">
          Global agricultural support network
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#251b30]">
          Nearby agricultural assistance
        </h2>

        <p className="mt-2 text-sm leading-7 text-[#6c6171]">
          Find mapped agricultural offices and government
          agricultural services around your confirmed location.
        </p>
      </div>

      {loading && (
        <p className="text-sm text-purple-800" aria-live="polite">
          Searching for nearby agricultural support...
        </p>
      )}

      {error && (
        <p className="rounded-xl border border-purple-200 bg-purple-50 p-4 text-sm text-purple-900">
          {error}
        </p>
      )}

      {!loading && !error && places.length === 0 && (
        <p className="rounded-xl bg-purple-50 p-4 text-sm leading-7 text-[#625866]">
          No mapped agricultural offices were found within 15 km.
          This does not mean that no agricultural professionals
          are available in your area.
        </p>
      )}

      {places.map((place) => (
        <article
          key={`${place.type}-${place.id}`}
          className="rounded-xl border border-[#e4dce7] p-4"
        >
          <h3 className="font-bold text-[#382447]">
            {place.name}
          </h3>

          <p className="mt-1 text-xs text-purple-700">
            {place.type}
          </p>

          {place.address && (
            <p className="mt-2 text-sm text-[#625866]">
              {place.address}
            </p>
          )}

          <a
            href={`https://www.openstreetmap.org/?mlat=${place.latitude}&mlon=${place.longitude}#map=16/${place.latitude}/${place.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-purple-800 underline"
          >
            View location on map
          </a>
        </article>
      ))}

      <p className="text-xs leading-6 text-[#756b79]">
        Map data: OpenStreetMap and Overpass API. These are
        mapped locations, not verified professional endorsements.
        Confirm qualifications, availability and services directly.
      </p>
    </section>
  );
}
