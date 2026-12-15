"use client";

import { useEffect, useState } from "react";
import { getData } from "country-list";
import NearbyAgriculturalSupport from "@/components/NearbyAgriculturalSupport";

export type PlantWeatherContext = {
  location: string;
  coordinates: [number, number];
  weather: WeatherData;
};

type Props = {
  plantName: string;
  diseaseName: string;
  onWeatherContext?: (context: PlantWeatherContext | null) => void;
};

type Country = {
  name: { common: string };
  cca2: string;
};

type AddressField = {
  key: string;
  label: string;
  placeholder: string;
};

type GeoFeature = {
  geometry: {
    coordinates: [number, number];
  };
  properties: {
    osm_key?: string;
    osm_value?: string;
    type?: string;
    name?: string;
    country?: string;
    countrycode?: string;
    state?: string;
    county?: string;
    district?: string;
    city?: string;
    town?: string;
    village?: string;
    suburb?: string;
    street?: string;
    housenumber?: string;
    postcode?: string;
  };
};

type WeatherData = {
  current?: {
    temperature_2m?: number;
    relative_humidity_2m?: number;
    precipitation?: number;
    wind_speed_10m?: number;
  };
  daily?: {
    time?: string[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
  };
};

const COUNTRY_FIELDS: Record<string, AddressField[]> = {
  RW: [
    { key: "province", label: "Province", placeholder: "Enter province" },
    { key: "district", label: "District", placeholder: "Enter district" },
    { key: "sector", label: "Sector", placeholder: "Enter sector" },
    { key: "cell", label: "Cell", placeholder: "Enter cell" },
    { key: "village", label: "Village (Umudugudu)", placeholder: "Enter village" },
  ],
  KE: [
    { key: "county", label: "County", placeholder: "Enter county" },
    { key: "subcounty", label: "Sub-county", placeholder: "Enter sub-county" },
    { key: "ward", label: "Ward", placeholder: "Enter ward" },
    { key: "location", label: "Location", placeholder: "Enter location" },
    { key: "village", label: "Village", placeholder: "Enter village" },
  ],
  US: [
    { key: "state", label: "State", placeholder: "Enter state" },
    { key: "county", label: "County", placeholder: "Enter county" },
    { key: "city", label: "City or town", placeholder: "Enter city or town" },
    { key: "street", label: "Street address", placeholder: "Enter street address" },
    { key: "postcode", label: "ZIP code", placeholder: "Enter ZIP code" },
  ],
  IN: [
    { key: "state", label: "State or Union Territory", placeholder: "Enter state or territory" },
    { key: "district", label: "District", placeholder: "Enter district" },
    { key: "subdistrict", label: "Sub-district", placeholder: "Enter sub-district" },
    { key: "locality", label: "Village or town", placeholder: "Enter village or town" },
    { key: "postcode", label: "PIN code", placeholder: "Enter PIN code" },
  ],
  GB: [
    { key: "region", label: "Country or constituent area", placeholder: "Enter area" },
    { key: "county", label: "County or council area", placeholder: "Enter county or council area" },
    { key: "city", label: "Town or city", placeholder: "Enter town or city" },
    { key: "street", label: "Street address", placeholder: "Enter street address" },
    { key: "postcode", label: "Postcode", placeholder: "Enter postcode" },
  ],
  BR: [
    { key: "state", label: "State", placeholder: "Enter state" },
    { key: "municipality", label: "Municipality", placeholder: "Enter municipality" },
    { key: "district", label: "District or bairro", placeholder: "Enter district or bairro" },
    { key: "street", label: "Street address", placeholder: "Enter street address" },
    { key: "postcode", label: "Postal code (CEP)", placeholder: "Enter CEP" },
  ],
  NG: [
    { key: "state", label: "State", placeholder: "Enter state" },
    { key: "lga", label: "Local Government Area (LGA)", placeholder: "Enter LGA" },
    { key: "town", label: "Town or city", placeholder: "Enter town or city" },
    { key: "ward", label: "Ward", placeholder: "Enter ward" },
    { key: "community", label: "Community or village", placeholder: "Enter community or village" },
  ],
  ZA: [
    { key: "province", label: "Province", placeholder: "Enter province" },
    { key: "district", label: "District municipality", placeholder: "Enter district municipality" },
    { key: "municipality", label: "Local municipality", placeholder: "Enter local municipality" },
    { key: "suburb", label: "Suburb or locality", placeholder: "Enter suburb or locality" },
    { key: "postcode", label: "Postal code", placeholder: "Enter postal code" },
  ],
  TZ: [
    { key: "region", label: "Region", placeholder: "Enter region" },
    { key: "district", label: "District", placeholder: "Enter district" },
    { key: "ward", label: "Ward", placeholder: "Enter ward" },
    { key: "village", label: "Village or street", placeholder: "Enter village or street" },
  ],
  UG: [
    { key: "region", label: "Region", placeholder: "Enter region" },
    { key: "district", label: "District", placeholder: "Enter district" },
    { key: "county", label: "County or sub-county", placeholder: "Enter county or sub-county" },
    { key: "parish", label: "Parish", placeholder: "Enter parish" },
    { key: "village", label: "Village", placeholder: "Enter village" },
  ],
  CA: [
    { key: "province", label: "Province or territory", placeholder: "Enter province or territory" },
    { key: "county", label: "County or regional district", placeholder: "Enter county or regional district" },
    { key: "city", label: "City or town", placeholder: "Enter city or town" },
    { key: "street", label: "Street address", placeholder: "Enter street address" },
    { key: "postcode", label: "Postal code", placeholder: "Enter postal code" },
  ],
  AU: [
    { key: "state", label: "State or territory", placeholder: "Enter state or territory" },
    { key: "lga", label: "Local government area", placeholder: "Enter local government area" },
    { key: "suburb", label: "Suburb or town", placeholder: "Enter suburb or town" },
    { key: "street", label: "Street address", placeholder: "Enter street address" },
    { key: "postcode", label: "Postcode", placeholder: "Enter postcode" },
  ],
};

const DEFAULT_FIELDS: AddressField[] = [
  { key: "region", label: "State, province or region", placeholder: "Enter region" },
  { key: "district", label: "District, county or local area", placeholder: "Enter district or county" },
  { key: "city", label: "City, town or municipality", placeholder: "Enter city or town" },
  { key: "locality", label: "Village, neighbourhood or locality", placeholder: "Enter locality" },
  { key: "street", label: "Street address (optional)", placeholder: "Enter street address" },
  { key: "postcode", label: "Postal code (optional)", placeholder: "Enter postal code" },
];

function getPlaceName(place: GeoFeature) {
  const p = place.properties;
  return [
    p.name,
    p.suburb,
    p.village,
    p.city,
    p.town,
    p.district,
    p.county,
    p.state,
    p.country,
  ]
    .filter((value, index, values) => Boolean(value) && values.indexOf(value) === index)
    .join(", ");
}

export default function PlantGlobalContext({
  plantName,
  diseaseName,
  onWeatherContext,
}: Props) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [countryCode, setCountryCode] = useState("");
  const [address, setAddress] = useState<Record<string, string>>({});
  const [matches, setMatches] = useState<GeoFeature[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [placeName, setPlaceName] = useState("");
  const [coordinates, setCoordinates] = useState<[number, number] | null>(null);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [searching, setSearching] = useState(false);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [error, setError] = useState("");

  // Send only confirmed, selected location and retrieved weather
  // to the parent diagnosis component.
  useEffect(() => {
    const worldwideCountries: Country[] = getData()
      .map(({ name, code }) => ({
        name: { common: name },
        cca2: code,
      }))
      .sort((a, b) => a.name.common.localeCompare(b.name.common));

    setCountries(worldwideCountries);
    setLoadingCountries(false);
  }, []);

  const selectedCountry = countries.find(
    (item) => item.cca2 === countryCode
  );

  const addressFields =
    COUNTRY_FIELDS[countryCode] || DEFAULT_FIELDS;

  function changeCountry(code: string) {
    setCountryCode(code);
    setAddress({});
    setMatches([]);
    setWeather(null);
    setPlaceName("");
    setCoordinates(null);
    setError("");
  }

  async function findLocation() {
    if (!selectedCountry) {
      setError("Select your country first.");
      return;
    }

    const entered = Object.entries(address)
      .map(([key, value]) => [key, String(value).trim()] as const)
      .filter(([, value]) => Boolean(value));

    if (entered.length === 0) {
      setError("Enter at least one location detail.");
      return;
    }

    setSearching(true);
    setError("");
    setMatches([]);
    setWeather(null);
    setPlaceName("");
    setCoordinates(null);
    onWeatherContext?.(null);

    try {
      const values = Object.fromEntries(entered);
      const country = selectedCountry.name.common;

      // Try the complete address first, followed by shorter combinations.
      const queryParts = [
        entered.map(([, value]) => value),
        [
          values.village,
          values.cell,
          values.sector,
          values.district,
          values.province,
        ].filter(Boolean),
        [
          values.village,
          values.district,
          values.province,
        ].filter(Boolean),
        [
          values.sector,
          values.district,
          values.province,
        ].filter(Boolean),
      ];

      const queries = Array.from(
        new Set(
          queryParts
            .filter((parts) => parts.length > 0)
            .map((parts) => [...parts, country].join(", "))
        )
      );

      const allResults = new Map<string, GeoFeature>();

      for (const query of queries) {
        const params = new URLSearchParams({
          q: query,
          limit: "20",
          lang: "en",
        });

        const response = await fetch(
          `https://photon.komoot.io/api/?${params.toString()}`,
          { headers: { Accept: "application/json" } }
        );

        if (!response.ok) {
          continue;
        }

        const data = await response.json() as {
          features?: GeoFeature[];
        };

        for (const item of data.features || []) {
          const coords = item.geometry?.coordinates;

          if (
            !Array.isArray(coords) ||
            coords.length < 2 ||
            !Number.isFinite(coords[0]) ||
            !Number.isFinite(coords[1])
          ) {
            continue;
          }

          const key = `${coords[0]},${coords[1]}`;
          if (!allResults.has(key)) {
            allResults.set(key, item);
          }
        }
      }

      const normalize = (value: unknown) =>
        String(value || "")
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^\p{L}\p{N}]+/gu, " ")
          .trim();

      const countryResults = Array.from(allResults.values()).filter(
        (item) => {
          const p = item.properties;
          const code = normalize(p.countrycode).toUpperCase();
          const name = normalize(p.country);

          return code === countryCode ||
            (!code && name === normalize(country));
        }
      );

      if (countryResults.length === 0) {
        throw new Error(
          `No map results were found in ${country}. Check the spelling or try a nearby town or district.`
        );
      }

      // Do not present rivers, streams or water bodies as farm locations.
      const usableResults = countryResults.filter((item) => {
        const p = item.properties;
        const key = normalize(p.osm_key);
        const value = normalize(p.osm_value);

        return key !== "waterway" &&
          !["river", "stream", "lake", "pond", "reservoir"].includes(value);
      });

      const candidates = usableResults.length
        ? usableResults
        : countryResults;

      // Photon can store administrative names in different fields.
      // Compare each entered name against all available address fields.
      const searchableFields = [
        "name",
        "state",
        "county",
        "district",
        "city",
        "town",
        "village",
        "suburb",
        "locality",
        "municipality",
        "street",
        "postcode",
      ] as const;

      const weights: Record<string, number> = {
        village: 8,
        cell: 7,
        sector: 6,
        district: 5,
        province: 4,
        city: 3,
        town: 3,
        location: 2,
        street: 1,
        postcode: 1,
      };

      function scoreLocation(item: GeoFeature) {
        const p = item.properties as Record<string, unknown>;

        const searchable = searchableFields
          .map((field) => normalize(p[field]))
          .filter(Boolean);

        const combined = searchable.join(" ");
        let score = 0;
        let matched = 0;

        for (const [field, value] of entered) {
          const expected = normalize(value);

          if (!expected) continue;

          const found = searchable.some(
            (actual) => actual.includes(expected) ||
              expected.includes(actual)
          );

          if (found || combined.includes(expected)) {
            score += weights[field] || 2;
            matched += 1;
          }
        }

        return { score, matched };
      }

      const ranked = candidates
        .map((item) => ({
          item,
          result: scoreLocation(item),
        }))
        .sort((a, b) =>
          b.result.score - a.result.score ||
          b.result.matched - a.result.matched
        );

      const results = ranked.slice(0, 10).map(({ item }) => item);

      if (results.length === 0) {
        throw new Error(
          "The map did not return usable location results. Try a nearby town or district."
        );
      }

      setMatches(results);

      if (ranked[0].result.matched === 0) {
        setError(
          "Map results were found in your selected country, but the entered locality names could not be matched reliably. Review the suggestions carefully before selecting one."
        );
      }
    } catch (err) {
      setMatches([]);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to search for this location. Please try again."
      );
    } finally {
      setSearching(false);
    }
  }

  async function loadWeather(place: GeoFeature) {
    const [longitude, latitude] = place.geometry.coordinates;

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      setError("The selected location does not have valid coordinates.");
      return;
    }

    setLoadingWeather(true);
    setError("");
    setWeather(null);

    try {
      const forecastUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}` +
        `&longitude=${longitude}` +
        `&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m` +
        `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
        `&timezone=auto&forecast_days=3`;

      const response = await fetch(forecastUrl);

      if (!response.ok) {
        throw new Error("Weather information is currently unavailable.");
      }

      const data: WeatherData = await response.json();

      setWeather(data);
      setPlaceName(getPlaceName(place));
      setCoordinates([latitude, longitude]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to retrieve local weather."
      );
    } finally {
      setLoadingWeather(false);
    }
  }

  const current = weather?.current;
  const daily = weather?.daily;

  return (
    <section className="mt-8 w-full space-y-6 rounded-3xl border border-purple-200 bg-white p-5 shadow-sm md:p-7">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-700">
          International plant intelligence
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#251b30]">
          Location and environmental assessment
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#6c6171]">
          Select your country first. PHYTO-NET will then display address
          fields adapted to that country's administrative structure.
          Enter the location where the plant is actually growing.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#382447]">
            Country
          </label>

          <select
            value={countryCode}
            onChange={(event) => changeCountry(event.target.value)}
            disabled={loadingCountries}
            className="w-full rounded-xl border border-[#d9cddd] bg-white px-4 py-3 text-sm text-[#382447] outline-none focus:border-purple-500 disabled:opacity-60"
          >
            <option value="">
              {loadingCountries ? "Loading countries..." : "Select your country"}
            </option>

            {countries.map((country) => (
              <option key={country.cca2} value={country.cca2}>
                {country.name.common}
              </option>
            ))}
          </select>
        </div>

        {selectedCountry && (
          <div className="space-y-4">
            <div className="rounded-xl border border-purple-100 bg-purple-50 p-4">
              <p className="text-sm font-semibold text-[#382447]">
                Address structure: {selectedCountry.name.common}
              </p>
              <p className="mt-1 text-xs leading-6 text-[#756b79]">
                Fill in the location details that apply to your area.
                Some administrative levels may not exist in every location.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {addressFields.map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm font-semibold text-[#382447]">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={address[field.key] || ""}
                    onChange={(event) =>
                      setAddress((previous) => ({
                        ...previous,
                        [field.key]: event.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-[#d9cddd] px-4 py-3 text-sm text-[#382447] outline-none focus:border-purple-500"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={findLocation}
              disabled={searching || loadingWeather}
              className="rounded-xl bg-[#65477b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#523465] disabled:opacity-50"
            >
              {searching ? "Finding your location..." : "Find my location"}
            </button>
          </div>
        )}
      </div>

      {matches.length > 0 && (
        <div className="space-y-3 rounded-2xl border border-purple-200 bg-[#faf8fb] p-5">
          <h3 className="font-bold text-[#382447]">
            Confirm the correct location
          </h3>
          <p className="text-sm leading-6 text-[#756b79]">
            Select the result that best matches the place where your plant
            is growing. Weather information will be retrieved for that
            location's coordinates.
          </p>

          {matches.map((place, index) => (
            <button
              key={`${place.geometry.coordinates.join(",")}-${index}`}
              type="button"
              onClick={() => loadWeather(place)}
              disabled={loadingWeather}
              className="block w-full rounded-xl border border-[#e4dce7] bg-white p-4 text-left text-sm font-medium text-[#382447] transition hover:border-purple-500 hover:bg-purple-50 disabled:opacity-50"
            >
              {getPlaceName(place) || selectedCountry?.name.common}
              <span className="mt-1 block text-xs font-normal text-[#756b79]">
                Select this location
              </span>
            </button>
          ))}

          {loadingWeather && (
            <p className="text-sm text-purple-800">
              Retrieving weather for the selected location...
            </p>
          )}
        </div>
      )}

      {error && (
        <p className="rounded-xl border border-purple-200 bg-purple-50 p-4 text-sm text-purple-900">
          {error}
        </p>
      )}

      {weather && current && (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#251b30] p-5 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-200">
              Confirmed weather location
            </p>

            <h3 className="mt-2 text-xl font-bold">{placeName}</h3>

            <p className="mt-4 text-3xl font-bold">
              {current.temperature_2m ?? "—"}°C
            </p>

            <p className="mt-1 text-sm text-purple-100">
              Current temperature
            </p>

            {coordinates && (
              <p className="mt-3 text-xs text-purple-200">
                Coordinates: {coordinates[0].toFixed(5)}, {coordinates[1].toFixed(5)}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              {
                label: "Humidity",
                value:
                  current.relative_humidity_2m != null
                    ? `${current.relative_humidity_2m}%`
                    : "Unavailable",
              },
              {
                label: "Precipitation",
                value:
                  current.precipitation != null
                    ? `${current.precipitation} mm`
                    : "Unavailable",
              },
              {
                label: "Wind speed",
                value:
                  current.wind_speed_10m != null
                    ? `${current.wind_speed_10m} km/h`
                    : "Unavailable",
              },
              {
                label: "Temperature",
                value:
                  current.temperature_2m != null
                    ? `${current.temperature_2m}°C`
                    : "Unavailable",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#e4dce7] bg-[#faf8fb] p-4"
              >
                <p className="text-xs text-[#756b79]">{item.label}</p>
                <p className="mt-2 font-bold text-[#382447]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {daily?.time && (
            <div>
              <h3 className="text-lg font-bold text-[#382447]">
                Three-day weather outlook
              </h3>

              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#e4dce7] text-[#756b79]">
                      <th className="p-3">Date</th>
                      <th className="p-3">Minimum</th>
                      <th className="p-3">Maximum</th>
                      <th className="p-3">Rain chance</th>
                    </tr>
                  </thead>

                  <tbody>
                    {daily.time.map((date, index) => (
                      <tr key={date} className="border-b border-[#eee7f0]">
                        <td className="p-3 font-medium text-[#382447]">
                          {date}
                        </td>
                        <td className="p-3">
                          {daily.temperature_2m_min?.[index] ?? "—"}°C
                        </td>
                        <td className="p-3">
                          {daily.temperature_2m_max?.[index] ?? "—"}°C
                        </td>
                        <td className="p-3">
                          {daily.precipitation_probability_max?.[index] ?? "—"}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
            <h3 className="font-bold text-[#382447]">
              Plant-health context
            </h3>

            <p className="mt-2 text-sm leading-7 text-[#625866]">
              Plant: {plantName || "Not identified"}
            </p>

            <p className="text-sm leading-7 text-[#625866]">
              Assessment: {diseaseName}
            </p>

            <p className="mt-3 text-sm leading-7 text-[#625866]">
              Temperature, humidity, rainfall and wind can influence plant
              health. These conditions provide additional environmental
              context, but do not independently confirm a disease or
              determine a treatment.
            </p>
          </div>

          <p className="text-xs leading-6 text-[#756b79]">
            Location search: OpenStreetMap-based Photon geocoding.
            Weather source: Open-Meteo. Location results and forecasts
            may not represent conditions at the exact plant or farm.
          </p>
        </div>
      )}

      {coordinates && (
        <NearbyAgriculturalSupport
          latitude={coordinates[0]}
          longitude={coordinates[1]}
        />
      )}
    </section>
  );
}
