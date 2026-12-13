
import Image from "next/image";
import Link from "next/link";

const structures = [
  {
    number: "01",
    title: "Roots",
    subtitle: "The foundation of a plant",
    description:
      "Roots usually grow below the soil. They anchor plants, absorb water and mineral nutrients, and may store food. Root systems vary between plant groups and environments.",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1400&q=90",
  },
  {
    number: "02",
    title: "Stems",
    subtitle: "Support and transport",
    description:
      "Stems support leaves, flowers and fruits. Their vascular tissues transport water, minerals and sugars between different parts of the plant.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400&q=90",
  },
  {
    number: "03",
    title: "Leaves",
    subtitle: "The main photosynthetic organs",
    description:
      "Leaves capture light energy and carry out photosynthesis. Their surfaces also allow gas exchange and the release of water vapour through transpiration.",
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1400&q=90",
  },
  {
    number: "04",
    title: "Flowers",
    subtitle: "Structures involved in reproduction",
    description:
      "In flowering plants, flowers contain reproductive structures. They support pollination and the formation of seeds after fertilisation.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1400&q=90",
  },
  {
    number: "05",
    title: "Fruits and seeds",
    subtitle: "Protection and new growth",
    description:
      "Fruits develop from the flower's ovary in flowering plants and often protect seeds. Seeds contain an embryo and stored resources that support early growth.",
    image:
      "https://images.unsplash.com/photo-1577234286642-fc512a5f8f11?w=1400&q=90",
  },
];

export default function PlantAnatomyPage() {
  return (
    <main className="min-h-screen bg-[#faf8fc] text-[#302443]">
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#302443]">
        <Image
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=2000&q=90"
          alt="A forest environment with diverse plant life"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#21182e]/95 via-[#302443]/65 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 py-28 md:px-12 lg:px-20">
          <p className="mb-7 text-xs font-bold uppercase tracking-[0.35em] text-purple-200">
            PHYTO-NET ENCYCLOPEDIA
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-white md:text-7xl">
            Plant Anatomy
            <br />
            <span className="text-purple-200">& Morphology.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            Discover the structures, tissues and organs that form plants, and
            understand how their different parts work together.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-24 md:px-12 lg:px-20">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-purple-700">
              UNDERSTANDING PLANT STRUCTURE
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              How plants are built.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-9 text-[#756b80]">
              Plant anatomy is the scientific study of the internal structures
              of plants, including their cells and tissues. Plant morphology
              studies their external form and appearance, including roots,
              stems, leaves, flowers and fruits.
            </p>
            <p className="mt-6 text-base leading-8 text-[#756b80]">
              Together, these fields help scientists understand how plants
              develop, transport materials, reproduce and adapt to their
              environments.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1300px] px-6 md:px-12 lg:px-20">
          <div className="mb-16 max-w-3xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-purple-700">
              THE MAJOR PLANT ORGANS
            </p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Exploring the parts of a plant.
            </h2>
            <p className="mt-6 text-base leading-8 text-[#756b80]">
              Each plant organ has specialised structures and functions. The
              following sections introduce the major organs of many familiar
              flowering plants.
            </p>
          </div>

          <div className="space-y-24">
            {structures.map((item, index) => (
              <article
                key={item.number}
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                  index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-[340px] overflow-hidden md:min-h-[440px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="py-5">
                  <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-purple-500">
                    {item.number}
                  </p>
                  <h3 className="text-4xl font-semibold tracking-tight md:text-5xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-purple-700">
                    {item.subtitle}
                  </p>
                  <div className="my-7 h-px w-20 bg-purple-300" />
                  <p className="max-w-xl text-base leading-8 text-[#756b80]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#302443] py-24 text-white">
        <div className="mx-auto grid max-w-[1300px] gap-12 px-6 md:grid-cols-2 md:items-center md:px-12 lg:px-20">
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-purple-200">
              THE SCIENCE INSIDE PLANTS
            </p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Cells, tissues and systems.
            </h2>
            <p className="mt-8 text-base leading-8 text-white/70">
              Plant organs are made of specialised tissues, which are made of
              cells. Important plant tissues include dermal tissue, ground
              tissue and vascular tissue. Vascular tissue includes xylem, which
              transports water and minerals, and phloem, which transports
              sugars and other organic substances.
            </p>
          </div>

          <div className="relative min-h-[380px] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1400&q=90"
              alt="Scientific botanical research"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1300px] px-6 py-24 md:px-12 lg:px-20">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-purple-700">
          CONTINUE YOUR RESEARCH
        </p>
        <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Explore more botanical knowledge.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-8 text-[#756b80]">
          Continue through the PHYTO-NET Encyclopedia to explore plant
          classification, physiology, ecology and biodiversity.
        </p>
        <Link
          href="/encyclopedia"
          className="mt-10 inline-block border-b border-purple-600 pb-2 text-sm font-semibold text-purple-800 transition-colors hover:text-purple-500"
        >
          Return to the Encyclopedia
        </Link>
      </section>
    </main>
  );
}
