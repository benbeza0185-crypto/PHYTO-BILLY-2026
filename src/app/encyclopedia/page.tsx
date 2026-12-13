
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const heroImages = [
  "/encyclopedia-mascot-1.png",
  "/encyclopedia-mascot-2.png",
  "/encyclopedia-mascot-3.png",
];

const categories = [
  {
    title: "Plant Taxonomy",
    description:
      "Explore plant classification, scientific names, families and evolutionary relationships.",
    detail: "CLASSIFICATION",
    href: "/encyclopedia/taxonomy",
  },
  {
    title: "Plant Anatomy",
    description:
      "Discover roots, stems, leaves, flowers, fruits, seeds and their structures.",
    detail: "PLANT STRUCTURE",
    href: "/encyclopedia/anatomy",
  },
  {
    title: "Plant Biology",
    description:
      "Understand photosynthesis, respiration, growth, reproduction and plant physiology.",
    detail: "LIFE PROCESSES",
  },
  {
    title: "Plant Ecology",
    description:
      "Learn how plants interact with ecosystems, climate, soil and other organisms.",
    detail: "ENVIRONMENT",
  },
  {
    title: "Plant Diversity",
    description:
      "Discover trees, flowers, grasses, ferns, mosses, conifers and aquatic plants.",
    detail: "BIODIVERSITY",
  },
  {
    title: "Conservation",
    description:
      "Explore endangered plants, habitat protection and global conservation research.",
    detail: "PROTECTION",
  },
];

const knowledgeAreas = [
  {
    title: "Morphology",
    description: "The external form and physical structures of plants.",
  },
  {
    title: "Genetics",
    description: "Plant genes, heredity, variation and genetic diversity.",
  },
  {
    title: "Reproduction",
    description: "Pollination, fertilisation, seeds and plant life cycles.",
  },
  {
    title: "Plant Chemistry",
    description: "Plant compounds, pigments and biochemical processes.",
  },
  {
    title: "Distribution",
    description: "Where plants grow and how they are distributed worldwide.",
  },
  {
    title: "Research",
    description: "Scientific discoveries and new botanical knowledge.",
  },
];

const featuredPlants = [
  {
    name: "Mango",
    scientific: "Mangifera indica",
    description:
      "A tropical fruit tree belonging to the cashew family, Anacardiaceae.",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=1200&q=90",
  },
  {
    name: "Coffee",
    scientific: "Coffea arabica",
    description:
      "An economically important flowering plant cultivated for its seeds.",
    image:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=90",
  },
  {
    name: "Sunflower",
    scientific: "Helianthus annuus",
    description:
      "A flowering plant known for its large flower heads and oil-rich seeds.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200&q=90",
  },
];

export default function EncyclopediaPage() {
  const [search, setSearch] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return categories;

    return categories.filter((category) =>
      `${category.title} ${category.description} ${category.detail}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  const filteredKnowledge = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return knowledgeAreas;

    return knowledgeAreas.filter((area) =>
      `${area.title} ${area.description}`.toLowerCase().includes(query)
    );
  }, [search]);

  const filteredPlants = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return featuredPlants;

    return featuredPlants.filter((plant) =>
      `${plant.name} ${plant.scientific} ${plant.description}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf8fc] text-[#302443]">
      {/* MASCOT IMAGE SLIDESHOW */}
      <section className="relative isolate flex min-h-[690px] items-center overflow-hidden px-6 py-24 text-white md:px-12 lg:px-20">
        {heroImages.map((image, index) => (
          <div
            key={image}
            aria-hidden="true"
            className={`absolute inset-0 -z-20 bg-cover bg-center transition-opacity duration-1000 ${
              activeImage === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${image}')` }}
          />
        ))}

        <div className="absolute inset-0 -z-10 bg-[#17102b]/55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#17102b]/90 via-[#17102b]/45 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.35em] text-[#e4c9f5]">
            PHYTO-NET · Botanical Knowledge Library
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
            Discover the science
            <br />
            behind the
            <br />
            <span className="text-[#d9b9f0]">plant kingdom.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/85 md:text-lg">
            Explore a growing botanical encyclopedia covering plant
            diversity, taxonomy, anatomy, genetics, ecology, conservation and
            scientific discoveries from around the world.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-7">
            <Link
              href="/plants"
              className="border border-white bg-white px-8 py-4 text-sm font-semibold text-[#302443] transition hover:bg-[#e9d9f3]"
            >
              Explore Plants
            </Link>

            <a
              href="#knowledge"
              className="border-b border-white/70 pb-2 text-sm font-semibold text-white transition hover:border-[#d9b9f0] hover:text-[#d9b9f0]"
            >
              Discover the Encyclopedia
            </a>
          </div>

          <div className="mt-14 flex items-center gap-3">
            {heroImages.map((image, index) => (
              <button
                key={image}
                type="button"
                aria-label={`Show mascot image ${index + 1}`}
                aria-pressed={activeImage === index}
                onClick={() => setActiveImage(index)}
                className={`h-1.5 transition-all duration-300 ${
                  activeImage === index
                    ? "w-12 bg-white"
                    : "w-5 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="relative z-10 mx-auto -mt-8 max-w-5xl px-5">
        <div className="border border-[#e8dff0] bg-white px-5 py-4 shadow-xl md:px-8">
          <label
            htmlFor="encyclopedia-search"
            className="mb-2 block text-[10px] font-bold uppercase tracking-[0.25em] text-purple-700"
          >
            Search the botanical encyclopedia
          </label>

          <input
            id="encyclopedia-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search plants, scientific subjects and knowledge areas..."
            className="w-full bg-transparent py-2 text-base text-[#302443] outline-none placeholder:text-[#a69bab] md:text-lg"
          />
        </div>
      </section>

      {/* THE WORLD OF BOTANICAL SCIENCE */}
      <section className="relative overflow-hidden bg-[#faf8fc] py-24 md:py-32">
        <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-6 md:grid-cols-[1.05fr_0.95fr] md:px-12 lg:gap-20 lg:px-20">
          <div className="relative z-10">
            <p className="mb-8 text-xs font-bold uppercase tracking-[0.35em] text-purple-700">
              THE WORLD OF BOTANICAL SCIENCE
            </p>

            <h2 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#302443] md:text-6xl lg:text-7xl">
              A deeper
              <br />
              understanding
              <br />
              <span className="text-[#9475ad]">of plant life.</span>
            </h2>

            <div className="mt-10 h-px w-24 bg-purple-400" />

            <p className="mt-8 max-w-xl text-base leading-8 text-[#756b80] md:text-lg md:leading-9">
              The PHYTO-NET Encyclopedia brings together botanical subjects and
              scientific knowledge in one place. Explore the structures,
              processes, relationships and diversity that make the plant
              kingdom essential to life on Earth.
            </p>
          </div>

          <div className="relative min-h-[420px] overflow-hidden md:min-h-[580px]">
            <Image
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1600&q=90"
              alt="Expansive botanical landscape"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-[#302443]/10" />
          </div>
        </div>
      </section>

      {/* KNOWLEDGE CATEGORIES */}
      <section
        id="knowledge"
        className="mx-auto max-w-7xl px-6 pb-24 md:px-12"
      >
        <div className="mb-12 border-b border-[#e5dce9] pb-7">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-purple-700">
            Explore the subjects
          </p>

          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Botanical knowledge
          </h2>
        </div>

        <div>
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category, index) => (
              <div
                key={category.title}
                className="grid gap-4 border-b border-[#e5dce9] py-8 md:grid-cols-[100px_1fr_1.2fr] md:items-center md:gap-8"
              >
                <p className="text-sm font-medium text-purple-700">
                  0{index + 1}
                </p>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {category.href ? (
                      <Link
                        href={category.href}
                        className="transition-colors hover:text-purple-700"
                      >
                        {category.title}
                      </Link>
                    ) : (
                      category.title
                    )}
                  </h3>

                  <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b8ba7]">
                    {category.detail}
                  </p>

                  {category.href && (
                    <Link
                      href={category.href}
                      className="mt-4 inline-block border-b border-purple-500 pb-1 text-xs font-semibold text-purple-800 transition-colors hover:text-purple-500"
                    >
                      Explore subject
                    </Link>
                  )}
                </div>

                <p className="max-w-xl text-sm leading-7 text-[#756b80]">
                  {category.description}
                </p>
              </div>
            ))
          ) : (
            <p className="py-10 text-[#756b80]">
              No matching botanical subjects were found.
            </p>
          )}
        </div>
      </section>

      {/* FEATURED PLANTS */}
      <section className="bg-[#f0eaf4] py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-purple-700">
                Botanical discoveries
              </p>

              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Plants worth exploring.
              </h2>
            </div>

            <Link
              href="/plants"
              className="w-fit border-b border-purple-700 pb-2 text-sm font-semibold text-purple-800 transition hover:text-purple-600"
            >
              Visit Plant Explorer
            </Link>
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            {filteredPlants.map((plant, index) => (
              <article key={plant.name} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e2d9e9]">
                  <Image
                    src={plant.image}
                    alt={plant.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="pt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-purple-700">
                    Featured plant · 0{index + 1}
                  </p>

                  <h3 className="text-3xl font-semibold tracking-tight">
                    {plant.name}
                  </h3>

                  <p className="mt-2 text-sm italic text-[#887b92]">
                    {plant.scientific}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-[#756b80]">
                    {plant.description}
                  </p>

                  <Link
                    href={`/plants?search=${encodeURIComponent(plant.name)}`}
                    className="mt-6 inline-block border-b border-purple-700 pb-2 text-sm font-semibold text-purple-800 transition hover:text-purple-600"
                  >
                    Explore this plant
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredPlants.length === 0 && search.trim() !== "" && (
            <p className="mt-8 text-[#756b80]">
              No featured plants match your search.
            </p>
          )}
        </div>
      </section>

      {/* KNOWLEDGE AREAS */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-purple-700">
            Scientific disciplines
          </p>

          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Understand plants from every perspective.
          </h2>

          <p className="mt-6 text-base leading-8 text-[#756b80]">
            Botanical science includes many connected disciplines. Each one
            helps researchers understand a different part of plant life.
          </p>
        </div>

        <div className="grid gap-x-16 md:grid-cols-2">
          {filteredKnowledge.map((area, index) => (
            <div
              key={area.title}
              className="border-t border-[#e5dce9] py-8"
            >
              <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-purple-700">
                0{index + 1}
              </p>

              <h3 className="text-2xl font-semibold">{area.title}</h3>

              <p className="mt-3 max-w-lg text-sm leading-7 text-[#756b80]">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH SECTION */}
      <section className="relative isolate min-h-[480px] overflow-hidden">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('/encyclopedia-mascot-2.png')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-[#241437]/80" />

        <div className="mx-auto flex min-h-[480px] max-w-7xl flex-col justify-center px-6 py-20 text-white md:px-12">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#e0c2f2]">
            Research · Discovery · Knowledge
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Botanical knowledge for a world of discovery.
          </h2>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/80">
            PHYTO-NET aims to make plant knowledge easier to explore and
            understand, supporting students, researchers and everyone
            interested in the science of plants.
          </p>

          <Link
            href="/plants"
            className="mt-9 w-fit border border-white px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#302443]"
          >
            Begin your exploration
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h3 className="text-2xl font-semibold tracking-[0.12em] text-[#302443]">
              PHYTO-NET
            </h3>

            <p className="mt-3 text-sm text-[#81758e]">
              Global Plant Knowledge Network
            </p>

            <p className="mt-5 text-xs text-[#a195ae]">
              Scientific knowledge. Botanical discovery. A greener future.
            </p>
          </div>

          <nav className="flex flex-wrap gap-7 text-sm font-semibold text-[#746782]">
            <Link href="/" className="transition hover:text-purple-700">
              Home
            </Link>

            <Link href="/plants" className="transition hover:text-purple-700">
              Plant Explorer
            </Link>

            <Link
              href="/encyclopedia"
              className="transition hover:text-purple-700"
            >
              Encyclopedia
            </Link>
          </nav>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-[#eee7f3] pt-6 text-xs text-[#a195ae]">
          © 2026 PHYTO-NET. A growing botanical knowledge platform.
        </div>
      </footer>
    </main>
  );
}

