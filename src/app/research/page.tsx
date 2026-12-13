
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { researchRecords } from "@/lib/research";

export default function ResearchPage() {
  const [search, setSearch] = useState("");
  const [activeHero, setActiveHero] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHero((current) => (current === 0 ? 1 : 0));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const filteredRecords = researchRecords.filter((record) =>
    [
      record.title,
      record.category,
      record.summary,
      ...record.keywords,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#291B3D]">

      {/* RESEARCH HERO */}

      <section className="relative min-h-[680px] overflow-hidden bg-[#241833] text-[#F8F0E6]">

        <Image
          src="/research-mascot-1.png"
          alt="PHYTO-NET monkey scientist examining a leaf"
          fill
          priority
          sizes="100vw"
          className={`object-cover transition-opacity duration-[1500ms] ${
            activeHero === 0 ? "opacity-55" : "opacity-0"
          }`}
        />

        <Image
          src="/research-mascot-2.png"
          alt="PHYTO-NET monkey scientist studying botanical research"
          fill
          sizes="100vw"
          className={`object-cover transition-opacity duration-[1500ms] ${
            activeHero === 1 ? "opacity-55" : "opacity-0"
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#21152F]/95 via-[#291B3D]/75 to-[#291B3D]/20" />

        <div className="relative z-10 mx-auto flex min-h-[680px] max-w-[1450px] items-center px-7 py-24 md:px-16">
          <div className="max-w-3xl">

            <p className="mb-8 text-xs font-semibold tracking-[0.35em] text-[#C5A4E1]">
              PHYTO-NET / GLOBAL RESEARCH DIVISION
            </p>

            <h1 className="text-5xl font-light leading-[1.12] md:text-7xl">
              Research that
              <br />
              becomes knowledge
              <br />
              <span className="font-semibold text-[#D1B2E8]">
                shared with the world.
              </span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-8 text-[#E5DCEB] md:text-lg">
              Discover botanical studies, scientific explanations
              and research records published within the PHYTO-NET
              knowledge network.
            </p>

            <a
              href="#research-library"
              className="mt-10 inline-block border border-[#D1B2E8] px-8 py-4 text-xs tracking-[0.2em] transition hover:bg-[#D1B2E8] hover:text-[#241833]"
            >
              EXPLORE PHYTO-NET RESEARCH
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="mx-auto grid max-w-[1350px] gap-12 px-7 py-28 md:grid-cols-2 md:px-16">
        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-[#8866A1]">
            OUR RESEARCH MISSION
          </p>

          <h2 className="mt-6 text-4xl font-light leading-tight md:text-5xl">
            Botanical knowledge created to be discovered and shared.
          </h2>
        </div>

        <div className="flex items-center">
          <p className="text-base leading-9 text-[#665B6D]">
            PHYTO-NET is developing an independent botanical
            information platform. Its research library organizes
            educational studies, documented observations and
            scientific publications into searchable records.
            Our long-term goal is to make reliable plant knowledge
            accessible to students, researchers and other websites.
          </p>
        </div>
      </section>

      {/* RESEARCH LIBRARY */}

      <section
        id="research-library"
        className="bg-[#EAE2EF] px-7 py-24 md:px-16"
      >
        <div className="mx-auto max-w-[1350px]">

          <p className="text-xs font-semibold tracking-[0.3em] text-[#8866A1]">
            PHYTO-NET RESEARCH LIBRARY
          </p>

          <div className="mt-5 grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="text-4xl font-light md:text-5xl">
              Explore our botanical knowledge.
            </h2>

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search publications, subjects or keywords..."
              className="w-full border-b border-[#A895B5] bg-transparent px-2 py-4 text-sm outline-none placeholder:text-[#82758A] focus:border-[#68418B]"
            />
          </div>

          <p className="mt-6 text-sm text-[#82758A]">
            {filteredRecords.length} research records available
          </p>

          <div className="mt-12 border-t border-[#CFC2D8]">

            {filteredRecords.map((record) => (
              <article
                key={record.slug}
                className="grid gap-8 border-b border-[#CFC2D8] py-10 md:grid-cols-[280px_1fr]"
              >
                <Link
                  href={`/research/${record.slug}`}
                  className="relative block aspect-[16/11] overflow-hidden"
                >
                  <Image
                    src={record.image}
                    alt={record.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                </Link>

                <div className="flex flex-col justify-center">

                  <p className="text-xs tracking-[0.2em] text-[#9276A5]">
                    RESEARCH RECORD {record.number} / {record.category}
                  </p>

                  <Link href={`/research/${record.slug}`}>
                    <h3 className="mt-4 text-3xl font-light leading-tight transition hover:text-[#76518F] md:text-4xl">
                      {record.title}
                    </h3>
                  </Link>

                  <p className="mt-5 max-w-2xl text-base leading-8 text-[#665B6D]">
                    {record.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#82758A]">
                    <span>{record.author}</span>
                    <span>{record.date}</span>
                    <span>{record.status}</span>
                  </div>

                  <Link
                    href={`/research/${record.slug}`}
                    className="mt-8 text-xs font-semibold tracking-[0.2em] text-[#76518F] hover:text-[#291B3D]"
                  >
                    READ RESEARCH PUBLICATION →
                  </Link>
                </div>
              </article>
            ))}

            {filteredRecords.length === 0 && (
              <p className="py-16 text-center text-[#665B6D]">
                No matching research records found.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* OPEN KNOWLEDGE */}

      <section className="bg-[#281B38] px-7 py-28 text-[#F8F0E6]">
        <div className="mx-auto max-w-[1100px]">

          <p className="text-xs tracking-[0.3em] text-[#C5A4E1]">
            OPEN BOTANICAL KNOWLEDGE
          </p>

          <h2 className="mt-7 text-4xl font-light leading-tight md:text-6xl">
            Making PHYTO-NET information accessible to the world.
          </h2>

          <p className="mt-7 max-w-2xl leading-8 text-[#D8CDDF]">
            Our platform is being developed to allow other
            researchers, educational platforms and websites
            to discover and access PHYTO-NET research records.
          </p>

          <a
            href="/api/research"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block border border-[#C5A4E1] px-8 py-4 text-xs tracking-[0.2em] transition hover:bg-[#C5A4E1] hover:text-[#281B38]"
          >
            VIEW OUR RESEARCH API
          </a>

        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-[#DCD2E2] px-7 py-10 md:px-16">
        <div className="mx-auto flex max-w-[1350px] flex-col justify-between gap-5 md:flex-row">
          <div>
            <p className="font-bold tracking-[0.18em]">
              PHYTO-NET
            </p>
            <p className="mt-2 text-xs text-[#82758A]">
              A Global Plant Knowledge Network
            </p>
          </div>

          <p className="text-xs text-[#82758A]">
            Botanical Research · Knowledge · Discovery
          </p>
        </div>
      </footer>

    </main>
  );
}
