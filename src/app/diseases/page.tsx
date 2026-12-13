
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const researchImages = [
  {
    src: "/diseases-research-1.png",
    alt: "PHYTO-NET student researcher examining a plant leaf",
  },
  {
    src: "/diseases-research-2.png",
    alt: "PHYTO-NET student researcher studying plant diseases",
  },
];

const diseaseAreas = [
  {
    number: "01",
    title: "Disease Explorer",
    description:
      "Explore plant diseases, discover their characteristics and access educational disease profiles.",
    detail: "Explore diseases",
    href: "/diseases/explorer",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "02",
    title: "Symptoms and Signs",
    description:
      "Learn about visible changes in leaves, stems, roots, fruits and other plant parts.",
    detail: "Study symptoms",
    href: "/diseases/symptoms",
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "03",
    title: "Causes of Plant Diseases",
    description:
      "Understand biological and environmental factors associated with plant diseases.",
    detail: "Explore causes",
    href: "/diseases/causes",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "04",
    title: "Affected Plants",
    description:
      "Discover the plants and agricultural crops associated with different diseases.",
    detail: "Explore plants",
    href: "/diseases/affected-plants",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "05",
    title: "Prevention and Management",
    description:
      "Study responsible prevention methods and educational plant-health management.",
    detail: "Learn management",
    href: "/diseases/management",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    number: "06",
    title: "Rwanda Plant Diseases",
    description:
      "Explore plant-health research and disease information relevant to Rwanda's agriculture.",
    detail: "Explore Rwanda",
    href: "/diseases/rwanda",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function DiseasesPage() {
  const [search, setSearch] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % researchImages.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const filteredAreas = diseaseAreas.filter((area) =>
    `${area.title} ${area.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#251b30]">

      {/* FULL BACKGROUND HERO SLIDESHOW */}
      <section className="relative isolate min-h-[680px] overflow-hidden bg-[#241630] px-6 py-24 text-white sm:px-12 lg:min-h-[760px] lg:px-20 lg:py-32">

        {/* BACKGROUND IMAGES */}
        {researchImages.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-[1500ms] ${
              activeImage === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* DARK PURPLE OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#241630]/95 via-[#241630]/75 to-[#241630]/35" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#241630]/60 via-transparent to-[#241630]/20" />

        {/* HERO CONTENT */}
        <div className="relative mx-auto flex min-h-[480px] max-w-7xl items-center">
          <div className="max-w-3xl">

            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#d6bd9b] sm:text-sm">
              PHYTO-NET / PLANT HEALTH RESEARCH
            </p>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Plant Diseases
              <span className="mt-3 block text-[#d7c2a5]">
                Intelligence Centre
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
              A scientific knowledge centre dedicated to understanding plant
              diseases, their causes, symptoms, affected crops and responsible
              management approaches.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#disease-explorer"
                className="rounded-full bg-[#d7c2a5] px-7 py-4 text-sm font-semibold text-[#281b32] transition hover:bg-white"
              >
                Explore disease knowledge
              </a>

              <a
                href="#research"
                className="rounded-full border border-white/50 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Research centre
              </a>

              <Link
                href="/diseases/diagnosis"
                className="rounded-full border border-[#d7c2a5] px-7 py-4 text-sm font-semibold text-[#d7c2a5] transition hover:bg-[#d7c2a5] hover:text-[#281b32]"
              >
                Start Plant Diagnosis
              </Link>

            </div>

            <div className="mt-12 flex items-center gap-3">
              {researchImages.map((image, index) => (
                <span
                  key={image.src}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    activeImage === index
                      ? "w-10 bg-[#d7c2a5]"
                      : "w-4 bg-white/50"
                  }`}
                />
              ))}

              <span className="ml-2 text-xs tracking-widest text-white/70">
                RESEARCH IN MOTION
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-12 lg:px-20">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b704f]">
              THE KNOWLEDGE CENTRE
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              Understanding plant diseases begins with knowledge.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-[#716879]">
            Plant diseases can affect food production, ecosystems and
            agricultural livelihoods. This centre brings together educational
            information and research topics to help students, researchers and
            agricultural communities understand plant health.
          </p>
        </div>
      </section>

      {/* PLANT DIAGNOSIS FEATURE */}
      <section className="px-6 pb-20 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#2a1c37] p-8 text-white sm:p-12 lg:p-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d7c2a5]">
                PHYTO-NET INTELLIGENT DIAGNOSIS
              </p>

              <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
                A photograph could be the beginning of understanding plant health.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
                Begin with a photograph of an affected plant. Our planned
                diagnosis system will help users explore possible diseases,
                review scientific findings and access verified plant-health
                guidance.
              </p>

              <Link
                href="/diseases/diagnosis"
                className="mt-9 inline-flex rounded-full bg-[#d7c2a5] px-8 py-4 text-sm font-semibold text-[#281b32] transition hover:bg-white"
              >
                Open Diagnosis Centre
              </Link>
            </div>

            <div className="border-t border-white/20 pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div className="space-y-7">
                {[
                  ["01", "Capture a plant photograph"],
                  ["02", "Explore possible disease findings"],
                  ["03", "Review verified treatment guidance"],
                  ["04", "Schedule treatment reminders"],
                ].map(([number, title]) => (
                  <div key={number} className="flex gap-5">
                    <span className="text-sm text-[#d7c2a5]">{number}</span>
                    <p className="text-base font-medium">{title}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* EXPLORER */}
      <section
        id="disease-explorer"
        className="bg-[#eae3d8] px-6 py-20 sm:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b704f]">
                KNOWLEDGE COLLECTION
              </p>

              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                Explore the centre
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-[#716879]">
                Explore the main areas of plant disease knowledge and research.
              </p>
            </div>

            <div className="w-full md:max-w-sm">
              <label
                htmlFor="disease-search"
                className="mb-3 block text-xs font-semibold uppercase tracking-widest text-[#62576b]"
              >
                Search the knowledge centre
              </label>

              <input
                id="disease-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search plant diseases..."
                className="w-full rounded-full border border-[#d1c6b9] bg-[#f8f5ef] px-6 py-4 text-sm outline-none transition placeholder:text-[#9a909f] focus:border-[#755889]"
              />
            </div>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filteredAreas.map((area) => (
              <article key={area.number} className="group">
                <Link href={area.href} className="block">
                  <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#d7cfc5]">
                    <img
                      src={area.image}
                      alt={area.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#21152d]/55 to-transparent" />

                    <span className="absolute bottom-5 left-5 text-sm font-medium tracking-[0.2em] text-white">
                      {area.number}
                    </span>
                  </div>

                  <div className="pt-6">
                    <h3 className="text-2xl font-semibold transition group-hover:text-[#76588b]">
                      {area.title}
                    </h3>

                    <p className="mt-3 min-h-[72px] text-sm leading-7 text-[#716879]">
                      {area.description}
                    </p>

                    <p className="mt-5 inline-block border-b border-[#8b704f] pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#725a43]">
                      {area.detail}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          {filteredAreas.length === 0 && (
            <p className="mt-12 text-center text-[#716879]">
              No matching knowledge areas found. Try another search.
            </p>
          )}

        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="px-6 py-24 sm:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b704f]">
              SCIENTIFIC UNDERSTANDING
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              Connecting plant health knowledge with research.
            </h2>

            <p className="mt-7 leading-8 text-[#716879]">
              The centre is designed to grow into a structured botanical
              knowledge resource, bringing together disease profiles,
              scientific references and information about plant health in
              Rwanda and around the world.
            </p>

            <p className="mt-5 leading-8 text-[#716879]">
              Its long-term goal is to make reliable plant disease information
              easier to discover, understand and reference.
            </p>
          </div>

          <div className="rounded-[28px] bg-[#2a1c37] p-9 text-white sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d7c2a5]">
              FUTURE RESEARCH SYSTEM
            </p>

            <div className="mt-10 space-y-7">
              {[
                ["01", "Structured disease information"],
                ["02", "Scientific references and publications"],
                ["03", "Rwanda-focused plant health knowledge"],
                ["04", "AI-assisted educational analysis"],
              ].map(([number, title]) => (
                <div
                  key={number}
                  className="flex gap-5 border-b border-white/15 pb-6 last:border-0"
                >
                  <span className="text-sm text-[#d7c2a5]">{number}</span>
                  <p className="text-lg font-medium">{title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="bg-[#eae3d8] px-6 py-12 sm:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b704f]">
            IMPORTANT INFORMATION
          </p>

          <p className="mt-4 max-w-4xl text-sm leading-7 text-[#716879]">
            PHYTO-NET provides educational plant health information. Website
            content should not be treated as a confirmed diagnosis or a
            substitute for advice from qualified agricultural and plant health
            professionals.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#241630] px-6 py-10 text-white sm:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-semibold tracking-[0.15em]">
              PHYTO-NET
            </p>

            <p className="mt-2 text-xs text-white/50">
              Plant Diseases Intelligence Centre
            </p>
          </div>

          <p className="text-xs text-white/50">
            Botanical knowledge. Research. Plant health.
          </p>
        </div>
      </footer>

    </main>
  );
}

