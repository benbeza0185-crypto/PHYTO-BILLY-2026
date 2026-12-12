
"use client";

import Link from "next/link";
import {
  Search,
  BookOpen,
  Microscope,
  Leaf,
  Globe2,
  Dna,
  Flower2,
  TreePine,
  Sprout,
  FlaskConical,
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  Library,
  Earth,
  GraduationCap,
  Telescope,
} from "lucide-react";
import { useMemo, useState } from "react";

const categories = [
  {
    title: "Plant Taxonomy",
    description: "Explore plant classification, scientific names, families and evolutionary relationships.",
    icon: Library,
    count: "Classification",
  },
  {
    title: "Plant Anatomy",
    description: "Discover roots, stems, leaves, flowers, fruits, seeds and their structures.",
    icon: Microscope,
    count: "Structure",
  },
  {
    title: "Plant Biology",
    description: "Understand photosynthesis, respiration, growth, reproduction and plant physiology.",
    icon: Dna,
    count: "Life processes",
  },
  {
    title: "Plant Ecology",
    description: "Learn how plants interact with ecosystems, climate, soil and other organisms.",
    icon: Earth,
    count: "Environment",
  },
  {
    title: "Plant Diversity",
    description: "Discover trees, flowers, grasses, ferns, mosses, conifers and aquatic plants.",
    icon: Flower2,
    count: "Biodiversity",
  },
  {
    title: "Conservation",
    description: "Explore endangered plants, habitat protection and global conservation research.",
    icon: ShieldCheck,
    count: "Protection",
  },
];

const knowledgeAreas = [
  {
    title: "Morphology",
    description: "The external form and physical structures of plants.",
    icon: Leaf,
  },
  {
    title: "Genetics",
    description: "Plant genes, heredity, variation and genetic diversity.",
    icon: Dna,
  },
  {
    title: "Reproduction",
    description: "Pollination, fertilisation, seeds and plant life cycles.",
    icon: Sprout,
  },
  {
    title: "Plant Chemistry",
    description: "Plant compounds, pigments and biochemical processes.",
    icon: FlaskConical,
  },
  {
    title: "Distribution",
    description: "Where plants grow and how they are distributed worldwide.",
    icon: Globe2,
  },
  {
    title: "Research",
    description: "Scientific discoveries and new botanical knowledge.",
    icon: Telescope,
  },
];

const featuredPlants = [
  {
    name: "Mango",
    scientific: "Mangifera indica",
    description: "A tropical fruit tree belonging to the cashew family, Anacardiaceae.",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=700&q=85",
  },
  {
    name: "Coffee",
    scientific: "Coffea arabica",
    description: "An economically important flowering plant cultivated for its seeds.",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=700&q=85",
  },
  {
    name: "Sunflower",
    scientific: "Helianthus annuus",
    description: "A flowering plant known for its large flower heads and oil-rich seeds.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700&q=85",
  },
];

export default function EncyclopediaPage() {
  const [search, setSearch] = useState("");

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categories;

    return categories.filter((category) =>
      `${category.title} ${category.description} ${category.count}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  return (
    <main className="min-h-screen bg-[#faf8fc] text-[#302443]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#291641] via-[#422365] to-[#65418a] px-6 py-20 text-white md:px-12 lg:px-20">
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-9 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-purple-300/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-purple-100">
            <BookOpen size={15} />
            PHYTO-NET KNOWLEDGE LIBRARY
          </div>

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Discover the Science
            <br />
            Behind the <span className="text-[#e1c7ff]">Plant Kingdom.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-purple-100 md:text-lg">
            Explore a growing botanical encyclopedia covering plant diversity,
            taxonomy, anatomy, genetics, ecology, conservation and scientific
            discoveries from around the world.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/plants"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-[#40215f] shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
            >
              Explore Plants
              <ArrowRight size={18} />
            </Link>

            <a
              href="#knowledge"
              className="inline-flex items-center gap-3 rounded-xl border border-white/30 bg-white/10 px-6 py-4 font-semibold text-white transition hover:bg-white/20"
            >
              Browse Knowledge
              <ChevronRight size={18} />
            </a>
          </div>

          <div className="mt-14 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <Library className="mb-3 text-purple-200" size={24} />
              <p className="text-2xl font-bold">Global</p>
              <p className="mt-1 text-sm text-purple-100">Botanical knowledge</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <Microscope className="mb-3 text-purple-200" size={24} />
              <p className="text-2xl font-bold">Scientific</p>
              <p className="mt-1 text-sm text-purple-100">Research-oriented learning</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <Globe2 className="mb-3 text-purple-200" size={24} />
              <p className="text-2xl font-bold">Connected</p>
              <p className="mt-1 text-sm text-purple-100">Worldwide plant information</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="relative z-10 mx-auto -mt-7 max-w-5xl px-5">
        <div className="flex items-center gap-4 rounded-2xl border border-[#e8dff0] bg-white p-3 shadow-xl">
          <Search className="ml-3 shrink-0 text-purple-700" size={23} />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search botanical subjects, knowledge areas..."
            className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#302443] outline-none placeholder:text-gray-400 md:text-base"
          />

          <span className="hidden rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700 sm:block">
            KNOWLEDGE SEARCH
          </span>
        </div>
      </section>

      {/* KNOWLEDGE CATEGORIES */}
      <section id="knowledge" className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-purple-700">
              EXPLORE THE SCIENCE
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Botanical Knowledge Areas
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[#81758e]">
              Explore the major scientific fields that help us understand the
              diversity and complexity of plants.
            </p>
          </div>

          <Link
            href="/plants"
            className="inline-flex items-center gap-2 font-semibold text-purple-700 hover:text-purple-900"
          >
            Open Plant Explorer <ArrowRight size={17} />
          </Link>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-purple-200 bg-white p-10 text-center">
            <Search className="mx-auto mb-3 text-purple-400" size={30} />
            <h3 className="font-bold">No matching knowledge areas</h3>
            <p className="mt-2 text-sm text-gray-500">
              Try another botanical subject.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.title}
                  className="group rounded-2xl border border-[#eee7f3] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-purple-700 transition group-hover:bg-purple-700 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-purple-600">
                    {category.count}
                  </p>

                  <h3 className="text-xl font-bold">{category.title}</h3>

                  <p className="mt-3 min-h-16 text-sm leading-7 text-[#81758e]">
                    {category.description}
                  </p>

                  <Link
                    href="/plants"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-purple-700"
                  >
                    Explore plants <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* FEATURED PLANTS */}
      <section className="border-y border-[#eee7f3] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[0.2em] text-purple-700">
                BOTANICAL SPOTLIGHT
              </p>
              <h2 className="text-3xl font-bold md:text-4xl">
                Featured Plant Discoveries
              </h2>
              <p className="mt-3 text-[#81758e]">
                Begin exploring some important members of the plant kingdom.
              </p>
            </div>

            <Link
              href="/plants"
              className="inline-flex items-center gap-2 font-semibold text-purple-700"
            >
              Discover more <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {featuredPlants.map((plant) => (
              <article
                key={plant.name}
                className="overflow-hidden rounded-2xl border border-[#eee7f3] bg-[#faf8fc] transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden bg-purple-50">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-600">
                    Featured species
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">{plant.name}</h3>

                  <p className="mt-1 text-sm italic text-purple-700">
                    {plant.scientific}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-[#81758e]">
                    {plant.description}
                  </p>

                  <Link
                    href="/plants"
                    className="mt-5 inline-flex items-center gap-2 font-bold text-purple-700"
                  >
                    Find this plant <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SCIENTIFIC KNOWLEDGE */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold tracking-[0.2em] text-purple-700">
            UNDERSTANDING PLANTS
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Explore Scientific Topics
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#81758e]">
            Go deeper into the processes, structures and scientific principles
            that explain plant life.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {knowledgeAreas.map((area) => {
            const Icon = area.icon;

            return (
              <Link
                href="/plants"
                key={area.title}
                className="flex items-center gap-5 rounded-2xl border border-[#eee7f3] bg-white p-5 transition hover:border-purple-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold">{area.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#81758e]">
                    {area.description}
                  </p>
                </div>

                <ChevronRight className="shrink-0 text-purple-500" size={19} />
              </Link>
            );
          })}
        </div>
      </section>

      {/* RESEARCH BANNER */}
      <section className="px-6 pb-20 md:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#291641] to-[#65418a] p-8 text-white md:p-14">
          <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative max-w-3xl">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <GraduationCap size={30} />
            </div>

            <p className="text-xs font-bold tracking-[0.2em] text-purple-200">
              KNOWLEDGE FOR EVERYONE
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              Every plant has a story.
              <br />
              Every discovery expands knowledge.
            </h2>

            <p className="mt-5 leading-8 text-purple-100">
              PHYTO-NET brings botanical information together to support
              students, researchers, educators and everyone interested in
              understanding the plant kingdom.
            </p>

            <Link
              href="/plants"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-[#40215f] transition hover:bg-purple-50"
            >
              Start discovering <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#eee7f3] bg-white px-6 py-10 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <Leaf size={23} />
              </div>
              <div>
                <h3 className="font-bold tracking-wide">PHYTO-NET</h3>
                <p className="text-xs text-[#81758e]">
                  Global Plant Knowledge Network
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#81758e]">
              Scientific knowledge. Botanical discovery. A greener future.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-semibold text-[#746782]">
            <Link href="/" className="hover:text-purple-700">
              Home
            </Link>
            <Link href="/plants" className="hover:text-purple-700">
              Plant Explorer
            </Link>
            <Link href="/encyclopedia" className="hover:text-purple-700">
              Encyclopedia
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-[#eee7f3] pt-6 text-xs text-[#a195ae]">
          © 2026 PHYTO-NET. A growing botanical knowledge platform.
        </div>
      </footer>
    </main>
  );
}
