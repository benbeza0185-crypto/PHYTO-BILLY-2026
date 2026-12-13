export const instant = false;

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Leaf,
  Search,
  BookOpen,
  Database,
  Sprout,
} from "lucide-react";
import { notFound } from "next/navigation";


type PlantRecord = {
  key: number;
  scientificName?: string;
  canonicalName?: string;
  rank?: string;
  family?: string;
  class?: string;
  order?: string;
  taxonomicStatus?: string;
};

const categories: Record<
  string,
  {
    title: string;
    description: string;
    method: "taxonomic" | "search";
    groups?: string[];
    terms?: string[];
  }
> = {
  "flowering-plants": {
    title: "Flowering Plants",
    description:
      "Explore flowering plants and their scientific classification through botanical records.",
    method: "taxonomic",
    groups: ["Magnoliophyta"],
  },

  "trees-and-shrubs": {
    title: "Trees and Shrubs",
    description:
      "Discover woody plants through scientific name searches. Trees and shrubs are growth forms, not one taxonomic group.",
    method: "search",
    terms: ["tree", "shrub"],
  },

  ferns: {
    title: "Ferns and Related Plants",
    description:
      "Explore ferns and related ancient plant lineages.",
    method: "taxonomic",
    groups: [
      "Polypodiopsida",
      "Lycopodiopsida",
      "Equisetopsida",
    ],
  },

  mosses: {
    title: "Mosses and Liverworts",
    description:
      "Discover mosses, liverworts and hornworts from different botanical lineages.",
    method: "taxonomic",
    groups: [
      "Bryophyta",
      "Marchantiophyta",
      "Anthocerotophyta",
    ],
  },

  gymnosperms: {
    title: "Conifers and Gymnosperms",
    description:
      "Explore conifers, cycads, ginkgo and other gymnosperm lineages.",
    method: "taxonomic",
    groups: [
      "Pinophyta",
      "Cycadophyta",
      "Ginkgophyta",
      "Gnetophyta",
    ],
  },

  "aquatic-plants": {
    title: "Aquatic and Other Plants",
    description:
      "Explore botanical records through aquatic-plant name searches. Aquatic plants occur across several plant lineages.",
    method: "search",
    terms: ["aquatic plant"],
  },
};

async function getTaxonKey(name: string): Promise<number | null> {
  try {
    const url = new URL("https://api.gbif.org/v1/species/match");
    url.searchParams.set("name", name);
    url.searchParams.set("kingdom", "Plantae");

    const response = await fetch(url.toString(), {
      next: { revalidate: 86400 },
    });

    if (!response.ok) return null;

    const data = await response.json();

    if (
      data.usageKey &&
      data.matchType !== "NONE" &&
      data.kingdom === "Plantae"
    ) {
      return data.usageKey;
    }

    return null;
  } catch {
    return null;
  }
}

async function getTaxonomicRecords(
  groups: string[],
): Promise<PlantRecord[]> {
  const keys = await Promise.all(groups.map(getTaxonKey));
  const validKeys = keys.filter(
    (key): key is number => key !== null,
  );

  const collections = await Promise.all(
    validKeys.map(async (key) => {
      const url = new URL(
        "https://api.gbif.org/v1/species/search",
      );

      url.searchParams.set("highertaxonKey", String(key));
      url.searchParams.set("rank", "SPECIES");
      url.searchParams.set("status", "ACCEPTED");
      url.searchParams.set("limit", "50");

      const response = await fetch(url.toString(), {
        next: { revalidate: 3600 },
      });

      if (!response.ok) return [];

      const data = await response.json();
      return (data.results ?? []) as PlantRecord[];
    }),
  );

  const unique = new Map<number, PlantRecord>();

  for (const collection of collections) {
    for (const plant of collection) {
      if (plant.key) unique.set(plant.key, plant);
    }
  }

  return Array.from(unique.values());
}

async function getSearchRecords(
  terms: string[],
): Promise<PlantRecord[]> {
  const collections = await Promise.all(
    terms.map(async (term) => {
      const url = new URL(
        "https://api.gbif.org/v1/species/search",
      );

      url.searchParams.set("q", term);
      url.searchParams.set("highertaxonKey", "6");
      url.searchParams.set("rank", "SPECIES");
      url.searchParams.set("status", "ACCEPTED");
      url.searchParams.set("limit", "50");

      const response = await fetch(url.toString(), {
        next: { revalidate: 3600 },
      });

      if (!response.ok) return [];

      const data = await response.json();
      return (data.results ?? []) as PlantRecord[];
    }),
  );

  const unique = new Map<number, PlantRecord>();

  for (const collection of collections) {
    for (const plant of collection) {
      if (plant.key) unique.set(plant.key, plant);
    }
  }

  return Array.from(unique.values());
}

export default async function PlantCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const selected = categories[category];

  if (!selected) notFound();

  let plants: PlantRecord[] = [];
  let unavailable = false;

  try {
    plants =
      selected.method === "taxonomic"
        ? await getTaxonomicRecords(selected.groups ?? [])
        : await getSearchRecords(selected.terms ?? []);
  } catch {
    unavailable = true;
  }

  const categoryNote =
    selected.method === "search"
      ? "This is a discovery search based on scientific database names. It is not a complete or strict taxonomic classification."
      : "Records are collected using taxonomic groups matched against the GBIF botanical backbone.";

  return (
    <main className="min-h-screen bg-[#f7f8f4] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/plants"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#315b3c] hover:text-[#183d27]"
        >
          <ArrowLeft size={18} />
          Back to Plant Explorer
        </Link>

        <section className="overflow-hidden rounded-3xl bg-[#103c2b] p-7 text-white md:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#d7d9a5]">
                <Leaf size={15} />
                PHYTO-NET Botanical Collection
              </div>

              <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
                {selected.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-white/80">
                {selected.description}
              </p>
            </div>

            <div className="hidden rounded-2xl border border-white/20 bg-white/10 p-6 md:block">
              <Sprout size={58} className="text-[#d7d9a5]" />
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#e4e9df] bg-white p-5">
            <Database className="mb-3 text-[#315b3c]" size={24} />
            <p className="text-sm text-gray-500">Data provider</p>
            <p className="mt-1 font-bold text-[#183d27]">GBIF</p>
          </div>

          <div className="rounded-2xl border border-[#e4e9df] bg-white p-5">
            <BookOpen className="mb-3 text-[#315b3c]" size={24} />
            <p className="text-sm text-gray-500">Collection records</p>
            <p className="mt-1 font-bold text-[#183d27]">
              {plants.length}
            </p>
          </div>

          <div className="rounded-2xl border border-[#e4e9df] bg-white p-5">
            <Search className="mb-3 text-[#315b3c]" size={24} />
            <p className="text-sm text-gray-500">Collection type</p>
            <p className="mt-1 font-bold text-[#183d27]">
              {selected.method === "taxonomic"
                ? "Taxonomic discovery"
                : "Name-based discovery"}
            </p>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-[#183d27]">
              Explore botanical records
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Select a record to open its detailed PHYTO-NET plant profile.
            </p>
          </div>

          {unavailable ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
              The botanical database is temporarily unavailable. Please try again later.
            </div>
          ) : plants.length === 0 ? (
            <div className="rounded-2xl border border-[#e4e9df] bg-white p-8 text-center">
              <Leaf className="mx-auto mb-3 text-[#64816a]" size={34} />
              <h3 className="text-lg font-bold text-[#183d27]">
                No records found
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                No matching records were returned for this collection.
                The database may not have matched the selected group.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {plants.map((plant) => (
                <Link
                  key={plant.key}
                  href={`/plants/${plant.key}`}
                  className="group rounded-2xl border border-[#e4e9df] bg-white p-5 transition hover:-translate-y-1 hover:border-[#9bb69c] hover:shadow-lg"
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="rounded-xl bg-[#edf4eb] p-3 text-[#315b3c]">
                      <Leaf size={22} />
                    </div>
                    <span className="rounded-full bg-[#f1f4ee] px-3 py-1 text-xs font-semibold text-[#49664d]">
                      {plant.rank ?? "Plant record"}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#183d27]">
                    {plant.canonicalName ??
                      plant.scientificName ??
                      "Scientific name unavailable"}
                  </h3>

                  {plant.scientificName &&
                    plant.canonicalName &&
                    plant.scientificName !== plant.canonicalName && (
                      <p className="mt-1 text-sm text-gray-500">
                        {plant.scientificName}
                      </p>
                    )}

                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    {plant.family && (
                      <p>
                        <span className="font-semibold">Family:</span>{" "}
                        {plant.family}
                      </p>
                    )}

                    {plant.class && (
                      <p>
                        <span className="font-semibold">Class:</span>{" "}
                        {plant.class}
                      </p>
                    )}

                    {plant.order && (
                      <p>
                        <span className="font-semibold">Order:</span>{" "}
                        {plant.order}
                      </p>
                    )}

                    {plant.taxonomicStatus && (
                      <p>
                        <span className="font-semibold">Status:</span>{" "}
                        {plant.taxonomicStatus}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-[#315b3c]">
                    View plant profile
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-[#e4e9df] bg-white p-5">
          <h3 className="font-bold text-[#183d27]">
            Scientific data and attribution
          </h3>
          <p className="mt-2 text-sm leading-7 text-gray-600">
            {categoryNote} Botanical names and classification records are
            retrieved from the Global Biodiversity Information Facility
            (GBIF). Open the original database record to review its source.
          </p>
          <a
            href="https://www.gbif.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#315b3c] hover:underline"
          >
            Visit GBIF
            <ArrowRight size={16} />
          </a>
        </section>
      </div>
    </main>
  );
}
