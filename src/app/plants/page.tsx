
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Leaf,
  BookOpen,
  Globe2,
  Microscope,
  Sprout,
  ChevronRight,
  Sparkles,
  LoaderCircle,
  X,
} from "lucide-react";

type PlantResult = {
  key: number;
  scientificName: string;
  canonicalName?: string;
  rank?: string;
  family?: string | null;
  kingdom?: string | null;
  status?: string | null;
  acceptedKey?: number;
};

const heroImages = [
  "/phyto-explorer-1.png",
  "/phyto-explorer-2.png",
];

const plantGroups = [
  {
    title: "Flowering Plants",
    slug: "flowering-plants",
    description:
      "Discover flowering plants, wildflowers, orchids, trees and thousands of other flowering groups.",
    icon: Sprout,
  },
  {
    title: "Trees and Shrubs",
    slug: "trees-and-shrubs",
    description:
      "Explore forest trees, tropical trees, woodland plants and woody vegetation.",
    icon: Leaf,
  },
  {
    title: "Ferns and Related Plants",
    slug: "ferns",
    description:
      "Discover ferns, horsetails, lycophytes and other ancient plant lineages.",
    icon: Globe2,
  },
  {
    title: "Mosses and Liverworts",
    slug: "mosses",
    description:
      "Explore mosses, liverworts and hornworts from different environments.",
    icon: Microscope,
  },
  {
    title: "Conifers and Gymnosperms",
    slug: "gymnosperms",
    description:
      "Learn about pines, cycads, ginkgo and other seed-producing plants.",
    icon: BookOpen,
  },
  {
    title: "Aquatic and Other Plants",
    slug: "aquatic-plants",
    description:
      "Discover aquatic plants, carnivorous plants, climbers and many more.",
    icon: Globe2,
  },
];

export default function PlantExplorerPage() {
  const [search, setSearch] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [suggestions, setSuggestions] = useState<PlantResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current === 0 ? 1 : 0));
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  // GLOBAL PLANT SEARCH
  useEffect(() => {
    const query = search.trim();

    if (query.length < 2) {
      setSuggestions([]);
      setSearching(false);
      setSearchError("");
      return;
    }

    const controller = new AbortController();

    const timer = window.setTimeout(async () => {
      setSearching(true);
      setSearchError("");

      try {
        const response = await fetch(
          `/api/plants/search?q=${encodeURIComponent(query)}`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Plant database search failed.");
        }

        const data = await response.json();
        setSuggestions(data.results ?? []);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        setSuggestions([]);
        setSearchError(
          "We could not connect to the plant database. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setSearching(false);
        }
      }
    }, 450);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  function clearSearch() {
    setSearch("");
    setSuggestions([]);
    setSearchError("");
    setShowSuggestions(false);
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#faf8ff] text-[#211b32]">

      {/* PAGE INTRODUCTION */}
      <section className="px-6 pb-5 pt-10 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#8054c7]">
            <Leaf size={16} />
            <span>PHYTO-NET GLOBAL DATABASE</span>
          </div>

          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[#211b32] md:text-5xl">
            Plant Explorer
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#777083] md:text-base">
            Explore the diversity of the plant kingdom. Discover plant
            identities, scientific knowledge, botanical research and
            information about plants from around the world.
          </p>
        </div>
      </section>

      {/* DISCOVERY HERO */}
      <section className="relative z-20 px-6 py-5 md:px-10 lg:px-14">
        <div className="relative mx-auto grid max-w-[1450px] items-center overflow-visible rounded-[30px] bg-gradient-to-br from-[#30204f] via-[#4b2877] to-[#7044a5] px-7 py-8 text-white shadow-[0_20px_60px_rgba(65,37,105,0.18)] md:px-12 lg:min-h-[390px] lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:py-7">

          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-purple-300/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-fuchsia-300/10 blur-[100px]" />

          {/* SEARCH AREA */}
          <div className="relative z-30 max-w-[610px] py-2">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-purple-100">
              <Sparkles size={14} />
              GLOBAL PLANT DISCOVERY
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-[43px]">
              Every plant has a history to discover.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-purple-100/85 md:text-base">
              Search plant names, scientific identities and botanical
              classifications to discover plants from across the world.
            </p>

            {/* LIVE GLOBAL SEARCH */}
            <div className="relative mt-7 max-w-[490px]">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setShowSuggestions(true);
                }}
                className="flex items-center gap-2 rounded-2xl border border-white/20 bg-white p-2 shadow-lg"
              >
                <Search
                  size={19}
                  className="ml-2 shrink-0 text-[#8064a8]"
                />

                <input
                  type="search"
                  value={search}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setShowSuggestions(true);
                  }}
                  placeholder="Search any plant name..."
                  aria-label="Search the global plant database"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-[#302443] outline-none placeholder:text-[#9b93a8]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="rounded-lg p-2 text-[#8064a8] hover:bg-[#f2edf8]"
                  >
                    <X size={17} />
                  </button>
                )}

                <button
                  type="submit"
                  className="rounded-xl bg-[#7547a8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#60358f]"
                >
                  Explore
                </button>
              </form>

              {/* SEARCH RESULTS */}
              {showSuggestions && search.trim().length >= 2 && (
                <div className="absolute left-0 right-0 top-full z-[100] mt-2 max-h-[70vh] overflow-y-auto overscroll-contain rounded-2xl border border-[#eee7f7] bg-white py-2 text-[#302443] shadow-2xl">

                  {searching && (
                    <div className="flex items-center gap-3 px-4 py-4 text-sm text-[#70677e]">
                      <LoaderCircle
                        size={18}
                        className="animate-spin text-[#8054c7]"
                      />
                      Searching global plant records...
                    </div>
                  )}

                  {!searching && searchError && (
                    <p className="px-4 py-4 text-sm text-[#9b526e]">
                      {searchError}
                    </p>
                  )}

                  {!searching &&
                    !searchError &&
                    suggestions.length === 0 && (
                      <p className="px-4 py-4 text-sm text-[#70677e]">
                        No matching records were found. Try another plant
                        name or scientific name.
                      </p>
                    )}

                  {!searching &&
                    suggestions.map((plant) => (
                      <Link
                        key={plant.key}
                        href={`/plants/${plant.acceptedKey ?? plant.key}`}
                        onClick={() => setShowSuggestions(false)}
                        className="flex items-center justify-between gap-3 border-b border-[#f2edf8] px-4 py-3 transition last:border-0 hover:bg-[#f6f0fc]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {plant.canonicalName ||
                              plant.scientificName}
                          </p>

                          <p className="mt-1 truncate text-xs italic text-[#8b8298]">
                            {plant.scientificName}
                          </p>

                          <p className="mt-1 text-xs text-[#a096ae]">
                            {[
                              plant.rank,
                              plant.family,
                              plant.status,
                            ]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        </div>

                        <ChevronRight
                          size={18}
                          className="shrink-0 text-[#8054c7]"
                        />
                      </Link>
                    ))}
                </div>
              )}
            </div>

            <p className="mt-4 text-xs text-purple-100/65">
              Search scientific names and other indexed botanical names.
            </p>
          </div>

          {/* ROTATING MASCOT */}
          <div className="relative z-0 mx-auto mt-5 h-[330px] w-full max-w-[520px] lg:mt-0 lg:h-[420px] lg:max-w-[560px]">

            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-300/20 blur-[80px] md:h-80 md:w-80" />

            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 md:h-80 md:w-80" />

            {heroImages.map((image, index) => (
              <div
                key={image}
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-[1500ms] ease-in-out ${
                  activeImage === index
                    ? "z-10 opacity-100"
                    : "z-0 opacity-0"
                }`}
              >
                <Image
                  src={image}
                  alt={`PHYTO-NET mascot discovery scene ${index + 1}`}
                  width={850}
                  height={850}
                  priority={index === 0}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-full w-full scale-110 object-contain"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse at center, black 55%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse at center, black 55%, transparent 100%)",
                  }}
                />
              </div>
            ))}

            {/* IMAGE SELECTORS */}
            <div className="absolute bottom-1 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show mascot image ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeImage === index
                      ? "w-8 bg-white"
                      : "w-2 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DATABASE STATISTICS */}
      <section className="px-6 py-8 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1450px] grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              value: "Global",
              label: "Plant knowledge",
              icon: Globe2,
            },
            {
              value: "Scientific",
              label: "Plant information",
              icon: Microscope,
            },
            {
              value: "Discover",
              label: "Plant diversity",
              icon: Sprout,
            },
            {
              value: "Research",
              label: "Learning resources",
              icon: BookOpen,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-[#eee8f5] bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1eafa] text-[#8054c7]">
                  <Icon size={19} />
                </div>

                <p className="text-lg font-bold text-[#332448]">
                  {item.value}
                </p>

                <p className="mt-1 text-xs text-[#898194]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* DISCOVERY FEATURES */}
      <section className="px-6 py-8 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8b62bf]">
              Explore knowledge
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#302443] md:text-3xl">
              Discover more about plants
            </h2>

            <p className="mt-2 text-sm text-[#898194]">
              Explore different areas of botanical knowledge.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Plant Encyclopedia",
                description:
                  "Explore plant identities, classifications and detailed botanical information.",
                icon: BookOpen,
              },
              {
                title: "Plant Science",
                description:
                  "Learn about plant structures, growth, reproduction and ecosystems.",
                icon: Microscope,
              },
              {
                title: "Global Plant Diversity",
                description:
                  "Discover the diversity of plants and their importance around the world.",
                icon: Globe2,
              },
            ].map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#eee8f5] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1eafa] text-[#8054c7]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-bold text-[#302443]">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#898194]">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* GLOBAL PLANT GROUPS */}
      <section className="px-6 py-10 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8b62bf]">
              Explore plant diversity
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#302443] md:text-3xl">
              Discover the plant kingdom
            </h2>

            <p className="mt-2 text-sm text-[#898194]">
              Explore different groups represented in global botanical
              records.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {plantGroups.map((group) => {
              const Icon = group.icon;

              return (
                <Link
                  key={group.title}
                  href={`/plants/category/${group.slug}`}
                  className="group block rounded-2xl border border-[#eee8f5] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1eafa] text-[#8054c7] transition group-hover:bg-[#e8dcf7]">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-bold text-[#302443]">
                    {group.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#898194]">
                    {group.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#f0ebf5] pt-4 text-sm font-semibold text-[#8054c7]">
                    <span>Explore collection</span>
                    <ArrowRight size={17} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM DISCOVERY BANNER */}
      <section className="px-6 pb-12 pt-4 md:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1450px] flex-col items-start justify-between gap-6 rounded-[26px] bg-[#eee7f7] p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8054c7]">
              The world of plants
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#302443] md:text-3xl">
              There is always something new to discover.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#756b84]">
              Continue exploring botanical knowledge through PHYTO-NET.
              Every discovery brings us closer to understanding the plant
              world.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#7547a8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#60358f]"
          >
            Back to home
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
