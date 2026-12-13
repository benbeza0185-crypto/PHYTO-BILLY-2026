
import Image from "next/image";
import Link from "next/link";

const classification = [
  ["Kingdom", "Plantae", "Plants"],
  ["Division", "Magnoliophyta", "Flowering plants"],
  ["Class", "Liliopsida", "Monocotyledons"],
  ["Order", "Poales", "Grass order"],
  ["Family", "Poaceae", "Grass family"],
  ["Genus", "Zea", "Maize genus"],
  ["Species", "Zea mays", "Maize"],
];

export default function TaxonomyPage() {
  return (
    <main className="min-h-screen bg-[#faf8fc] text-[#302443]">
      <section className="relative overflow-hidden bg-[#241437] px-6 py-24 text-white md:px-16 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-7 text-xs font-bold uppercase tracking-[0.3em] text-[#d9b9f0]">
            PHYTO-NET ENCYCLOPEDIA / BOTANICAL SCIENCE
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
            Plant Taxonomy
            <br />
            <span className="text-[#d9b9f0]">
              and Classification
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75">
            Discover how scientists identify, name, describe and organize
            the extraordinary diversity of plants on Earth.
          </p>

          <p className="mt-12 text-xs uppercase tracking-[0.25em] text-white/50">
            KNOWLEDGE AREA 01
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-16">
        <nav className="mb-16 text-sm text-[#887b92]">
          <Link href="/encyclopedia" className="hover:text-purple-700">
            Encyclopedia
          </Link>
          <span className="mx-3">/</span>
          <span className="text-[#302443]">Plant Taxonomy</span>
        </nav>

        <section className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-purple-700">
              01 · INTRODUCTION
            </p>

            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
              Understanding the science of plant classification.
            </h2>

            <p className="mt-7 text-base leading-8 text-[#756b80]">
              Plant taxonomy is the branch of botany concerned with
              identifying, describing, naming and classifying plants.
              It helps scientists organize plant diversity into groups
              based on shared characteristics and evolutionary relationships.
            </p>

            <p className="mt-5 text-base leading-8 text-[#756b80]">
              Through taxonomy, researchers around the world can communicate
              about the same plant using standardized scientific names.
              This reduces confusion caused by different local and common names.
            </p>
          </div>

          <div className="relative min-h-[380px] overflow-hidden md:min-h-[480px]">
            <Image
              src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1400&q=90"
              alt="Detailed botanical plant leaves"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="py-24">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-purple-700">
            02 · IMPORTANCE
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight">
            Why is plant classification important?
          </h2>

          <p className="mt-7 max-w-4xl text-base leading-8 text-[#756b80]">
            Millions of plant records and many thousands of recognized
            plant species make organized classification essential.
            Taxonomy helps researchers identify species, study biodiversity,
            understand plant evolution, support conservation and share
            scientific information accurately.
          </p>

          <div className="mt-12 grid gap-10 border-y border-[#e5dce9] py-10 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Scientific communication</h3>
              <p className="mt-3 leading-7 text-[#756b80]">
                Scientific names help researchers identify plants consistently
                across countries and languages.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Biodiversity research</h3>
              <p className="mt-3 leading-7 text-[#756b80]">
                Classification helps scientists document and study the
                diversity of plant species.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Conservation</h3>
              <p className="mt-3 leading-7 text-[#756b80]">
                Correct identification supports the protection of threatened
                plants and their habitats.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">Understanding evolution</h3>
              <p className="mt-3 leading-7 text-[#756b80]">
                Classification helps scientists investigate relationships
                among different plant groups.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-purple-700">
            03 · CLASSIFICATION HIERARCHY
          </p>

          <h2 className="text-4xl font-semibold leading-tight">
            How plants are classified.
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-[#756b80]">
            Biological classification uses a hierarchy of groups.
            Each level organizes organisms into increasingly specific
            categories. The following example uses maize.
          </p>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-purple-300 text-xs uppercase tracking-wider text-purple-800">
                  <th className="px-4 py-5">Rank</th>
                  <th className="px-4 py-5">Scientific group</th>
                  <th className="px-4 py-5">Description</th>
                </tr>
              </thead>
              <tbody>
                {classification.map((item) => (
                  <tr key={item[0]} className="border-b border-[#e5dce9]">
                    {item.map((value, index) => (
                      <td
                        key={index}
                        className={`px-4 py-5 text-sm ${
                          index === 0
                            ? "font-semibold text-purple-800"
                            : "text-[#756b80]"
                        }`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-5 text-xs leading-6 text-[#93869e]">
            Note: This is a simplified educational classification example.
            Modern plant classification uses updated evolutionary evidence
            and taxonomic systems.
          </p>
        </section>

        <section className="grid gap-12 py-24 md:grid-cols-2 md:items-center">
          <div className="relative min-h-[380px] overflow-hidden md:min-h-[480px]">
            <Image
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1400&q=90"
              alt="Green plant growing in natural light"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-purple-700">
              04 · SCIENTIFIC NAMING
            </p>

            <h2 className="text-4xl font-semibold leading-tight">
              Binomial nomenclature.
            </h2>

            <p className="mt-7 leading-8 text-[#756b80]">
              Binomial nomenclature is the scientific system of naming
              species using two words. The first word identifies the genus,
              while the second is the specific epithet.
            </p>

            <div className="mt-8 border-l-2 border-purple-400 pl-6">
              <p className="text-xs uppercase tracking-[0.2em] text-purple-700">
                Example
              </p>
              <p className="mt-3 text-3xl font-semibold italic">
                Mangifera indica
              </p>
              <p className="mt-2 text-sm text-[#887b92]">
                The scientific name of the mango.
              </p>
            </div>

            <p className="mt-8 leading-8 text-[#756b80]">
              The genus begins with a capital letter, while the specific
              epithet begins with a lowercase letter. Both words are
              normally written in italics.
            </p>
          </div>
        </section>

        <section className="border-t border-[#e5dce9] py-20">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-purple-700">
            05 · PLANT IDENTIFICATION
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight">
            How do scientists identify plants?
          </h2>

          <p className="mt-7 max-w-4xl leading-8 text-[#756b80]">
            Scientists examine observable characteristics such as leaf
            arrangement, flower structure, fruit, seeds and growth patterns.
            They may also study microscopic anatomy, DNA sequences and
            herbarium specimens to establish a plant's identity and
            relationships.
          </p>

          <div className="mt-12 space-y-0">
            {[
              "Observe the plant's visible characteristics.",
              "Record important features such as leaves and flowers.",
              "Compare observations with botanical descriptions and identification keys.",
              "Examine scientific specimens and relevant research.",
              "Confirm the identification using reliable taxonomic evidence.",
            ].map((step, index) => (
              <div
                key={step}
                className="flex gap-7 border-b border-[#e5dce9] py-6"
              >
                <span className="text-sm font-semibold text-purple-700">
                  0{index + 1}
                </span>
                <p className="text-base leading-7 text-[#756b80]">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-[#e5dce9] py-20">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-purple-700">
            06 · SCIENTIFIC REFERENCES
          </p>

          <h2 className="text-4xl font-semibold">
            Continue your research.
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-[#756b80]">
            Consult established botanical databases and scientific
            organizations for updated plant names, classification and
            research information.
          </p>

          <div className="mt-10 space-y-6">
            <a
              href="https://powo.science.kew.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-[#e5dce9] pb-5 text-lg font-semibold text-purple-800 hover:text-purple-600"
            >
              Plants of the World Online — Royal Botanic Gardens, Kew
            </a>

            <a
              href="https://www.gbif.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-[#e5dce9] pb-5 text-lg font-semibold text-purple-800 hover:text-purple-600"
            >
              Global Biodiversity Information Facility
            </a>

            <a
              href="https://www.iapt-taxon.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-[#e5dce9] pb-5 text-lg font-semibold text-purple-800 hover:text-purple-600"
            >
              International Association for Plant Taxonomy
            </a>
          </div>
        </section>

        <section className="border-t border-[#e5dce9] py-12">
          <Link
            href="/encyclopedia"
            className="text-sm font-semibold text-purple-800 hover:text-purple-600"
          >
            Back to the Encyclopedia
          </Link>
        </section>
      </div>
    </main>
  );
}
