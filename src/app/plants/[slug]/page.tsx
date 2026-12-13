export const instant = false;
type PlantRecord = {
  key: number;
  scientificName?: string;
  canonicalName?: string;
  rank?: string;
  taxonomicStatus?: string;
  kingdom?: string;
  phylum?: string;
  class?: string;
  order?: string;
  family?: string;
  genus?: string;
  species?: string;
  authorship?: string;
  vernacularName?: string;
  parent?: string;
  numDescendants?: number;
};

type GBIFItem = {
  key?: number;
  scientificName?: string;
  vernacularName?: string;
  language?: string;
  taxonomicStatus?: string;
  description?: string;
  type?: string;
  source?: string;
  locality?: string;
  country?: string;
  countryCode?: string;
  status?: string;
  identifier?: string;
  title?: string;
  creator?: string;
  publisher?: string;
  license?: string;
  rightsHolder?: string;
  citation?: string;
  rank?: string;
};

type ApiList<T> = {
  results?: T[];
  count?: number;
};

async function getGBIF<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/json" },
    });

    if (!response.ok) return null;

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div className="rounded-2xl border border-[#eee7f3] bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 break-words text-lg font-bold text-[#30234b]">
        {value || "Not recorded"}
      </p>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-[#30234b]">{title}</h2>
        {description && (
          <p className="mt-2 text-sm leading-7 text-gray-600">
            {description}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-[#eee7f3] bg-white p-6 shadow-sm md:p-8">
        {children}
      </div>
    </section>
  );
}

export default async function PlantProfile({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const key = Number(slug);

  if (!Number.isInteger(key) || key <= 0) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] p-8 text-[#30234b]">
        <h1 className="text-3xl font-bold">Invalid plant record</h1>
        <p className="mt-3">
          Please return to Plant Explorer and select a valid plant.
        </p>
        <a
          href="/plants"
          className="mt-6 inline-block text-purple-700 underline"
        >
          Back to Plant Explorer
        </a>
      </main>
    );
  }

  const base = "https://api.gbif.org/v1/species";

  const [
    plant,
    namesData,
    synonymsData,
    descriptionsData,
    distributionsData,
    mediaData,
    referencesData,
    profilesData,
    parentsData,
  ] = await Promise.all([
    getGBIF<PlantRecord>(`${base}/${key}?language=en`),
    getGBIF<ApiList<GBIFItem>>(`${base}/${key}/vernacularNames`),
    getGBIF<ApiList<GBIFItem>>(`${base}/${key}/synonyms`),
    getGBIF<ApiList<GBIFItem>>(`${base}/${key}/descriptions`),
    getGBIF<ApiList<GBIFItem>>(`${base}/${key}/distributions`),
    getGBIF<ApiList<GBIFItem>>(`${base}/${key}/media`),
    getGBIF<ApiList<GBIFItem>>(`${base}/${key}/references`),
    getGBIF<ApiList<GBIFItem>>(`${base}/${key}/speciesProfiles`),
    getGBIF<PlantRecord[]>(`${base}/${key}/parents`),
  ]);

  if (!plant || !plant.scientificName) {
    return (
      <main className="min-h-screen bg-[#f7f5f1] p-8 text-[#30234b]">
        <h1 className="text-3xl font-bold">Plant record unavailable</h1>
        <p className="mt-3">
          We could not find this botanical record. Please return to Plant
          Explorer and choose another result.
        </p>
        <a
          href="/plants"
          className="mt-6 inline-block text-purple-700 underline"
        >
          Back to Plant Explorer
        </a>
      </main>
    );
  }

  const commonNames = namesData?.results ?? [];
  const synonyms = synonymsData?.results ?? [];
  const descriptions = descriptionsData?.results ?? [];
  const distributions = distributionsData?.results ?? [];
  const references = referencesData?.results ?? [];
  const profiles = profilesData?.results ?? [];
  const parents = parentsData ?? [];

  const images = (mediaData?.results ?? []).filter(
    (item) =>
      item.type === "StillImage" &&
      typeof item.identifier === "string" &&
      /^https?:\/\//i.test(item.identifier)
  );

  const mainImage = images[0];

  const description = descriptions.find(
    (item) => item.description?.trim()
  );

  const uniqueLocations = Array.from(
    new Set(
      distributions
        .map((item) => item.locality || item.country)
        .filter((value): value is string => Boolean(value))
    )
  );

  // Build the available taxonomic lineage.
  const lineage = [...parents, plant].filter(
    (taxon, index, array) =>
      array.findIndex((item) => item.key === taxon.key) === index
  );

  return (
    <main className="min-h-screen bg-[#f7f5f1] text-[#30234b]">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <a
          href="/plants"
          className="text-sm font-semibold text-purple-700 hover:underline"
        >
          ← Back to Plant Explorer
        </a>

        {/* PLANT IDENTITY */}
        <section className="mt-8 overflow-hidden rounded-3xl bg-[#241638] text-white">
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200">
                PHYTO-NET Botanical Encyclopedia
              </p>

              <h1 className="mt-5 break-words text-3xl font-bold md:text-5xl">
                {plant.canonicalName || plant.scientificName}
              </h1>

              <p className="mt-4 break-words text-lg italic text-purple-200">
                {plant.scientificName}
              </p>

              <p className="mt-4 text-sm text-purple-100">
                {plant.authorship || "Scientific authorship not recorded"}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
                  {plant.rank || "Taxonomic rank not recorded"}
                </span>

                <span className="rounded-full bg-white/10 px-4 py-2 text-sm">
                  {plant.taxonomicStatus || "Taxonomic status not recorded"}
                </span>
              </div>

              <p className="mt-6 text-sm text-purple-100">
                GBIF record number: {key}
              </p>
            </div>

            <div className="min-h-[280px] bg-[#38264d]">
              {mainImage ? (
                <img
                  src={mainImage.identifier}
                  alt={mainImage.title || plant.scientificName}
                  className="h-full min-h-[280px] w-full object-cover"
                />
              ) : (
                <div className="flex min-h-[280px] items-center justify-center p-8 text-center text-purple-100">
                  No image is currently available for this botanical record.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* QUICK CLASSIFICATION */}
        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard label="Kingdom" value={plant.kingdom} />
          <InfoCard label="Family" value={plant.family} />
          <InfoCard label="Order" value={plant.order} />
          <InfoCard label="Genus" value={plant.genus} />
        </section>

        {/* BOTANICAL DESCRIPTION */}
        <Section
          title="Botanical description"
          description="Published descriptions available in the connected botanical database."
        >
          {description ? (
            <>
              <p className="whitespace-pre-line leading-8 text-gray-700">
                {description.description}
              </p>

              {description.source && (
                <p className="mt-5 text-xs text-gray-500">
                  Description source: {description.source}
                </p>
              )}

              {description.type && (
                <p className="mt-2 text-xs text-gray-500">
                  Description type: {description.type}
                </p>
              )}
            </>
          ) : (
            <p className="leading-7 text-gray-600">
              A published botanical description is not currently available
              in this record.
            </p>
          )}
        </Section>

        {/* IMPROVED SCIENTIFIC CLASSIFICATION */}
        <Section
          title="Scientific classification"
          description="Explore the scientific identity and taxonomic lineage of this botanical record."
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoCard label="Kingdom" value={plant.kingdom} />
            <InfoCard label="Phylum" value={plant.phylum} />
            <InfoCard label="Class" value={plant.class} />
            <InfoCard label="Order" value={plant.order} />
            <InfoCard label="Family" value={plant.family} />
            <InfoCard label="Genus" value={plant.genus} />
            <InfoCard label="Species" value={plant.species} />
            <InfoCard label="Taxonomic rank" value={plant.rank} />
            <InfoCard label="Taxonomic status" value={plant.taxonomicStatus} />
          </div>

          <div className="mt-10 border-t border-gray-100 pt-7">
            <h3 className="text-xl font-bold text-[#30234b]">
              Taxonomic lineage
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-600">
              The hierarchical scientific classification connecting this
              organism to its broader taxonomic groups.
            </p>

            {lineage.length > 0 ? (
              <div className="mt-6 space-y-3">
                {lineage.map((taxon, index) => (
                  <div
                    key={`${taxon.key}-${index}`}
                    className="flex items-center gap-4 rounded-xl border border-[#eee7f3] bg-[#faf8fc] p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eee7f8] text-sm font-bold text-purple-800">
                      {index + 1}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                        {taxon.rank || "Taxonomic group"}
                      </p>

                      <p className="mt-1 break-words font-semibold text-[#30234b]">
                        {taxon.scientificName || "Name not recorded"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-[#faf8fc] p-5 text-gray-600">
                The taxonomic ancestor records are not currently available
                for this plant.
              </p>
            )}
          </div>

          <div className="mt-8 rounded-xl bg-[#f5f0fa] p-5">
            <h3 className="font-bold text-[#30234b]">
              Understanding classification
            </h3>

            <p className="mt-2 text-sm leading-7 text-gray-700">
              Kingdom, phylum, class, order, family, genus and species
              represent different levels of biological classification.
              Each level groups organisms according to their evolutionary
              and taxonomic relationships. Some plants may have additional
              ranks or missing records.
            </p>
          </div>
        </Section>

        {/* COMMON NAMES */}
        <Section
          title="Common names"
          description="Names recorded in different languages and regions."
        >
          {commonNames.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {commonNames.slice(0, 100).map((item, index) => (
                <div
                  key={`${item.vernacularName}-${item.language}-${index}`}
                  className="rounded-xl bg-[#f8f5fb] p-4"
                >
                  <p className="font-semibold">
                    {item.vernacularName || "Name not recorded"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Language: {item.language || "Not specified"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              No common names are currently listed in this record.
            </p>
          )}
        </Section>

        {/* SYNONYMS */}
        <Section
          title="Synonyms and alternative scientific names"
          description="Other scientific names associated with this taxonomic record."
        >
          {synonyms.length > 0 ? (
            <div className="space-y-3">
              {synonyms.slice(0, 100).map((item, index) => (
                <div
                  key={`${item.key}-${index}`}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3"
                >
                  <span className="italic">
                    {item.scientificName || "Name not recorded"}
                  </span>

                  <span className="text-xs text-gray-500">
                    {item.taxonomicStatus || "Synonym"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              No synonyms are currently listed in this record.
            </p>
          )}
        </Section>

        {/* DISTRIBUTION */}
        <Section
          title="Geographic distribution"
          description="Places and distribution records associated with this plant."
        >
          {uniqueLocations.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-3">
                {uniqueLocations.slice(0, 100).map((location) => (
                  <span
                    key={location}
                    className="rounded-full bg-purple-50 px-4 py-2 text-sm text-purple-900"
                  >
                    {location}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-xs text-gray-500">
                These are database distribution records, not a complete map
                of every place where the plant grows.
              </p>
            </>
          ) : (
            <p className="text-gray-600">
              Geographic distribution information is not currently available.
            </p>
          )}
        </Section>

        {/* ADDITIONAL PROFILES */}
        <Section
          title="Additional scientific profiles"
          description="Other descriptive information supplied through the available species profile records."
        >
          {profiles.length > 0 ? (
            <div className="space-y-6">
              {profiles.slice(0, 50).map((item, index) => (
                <article
                  key={`${item.type}-${index}`}
                  className="border-b border-gray-100 pb-5 last:border-0"
                >
                  <h3 className="font-bold">
                    {item.type || "Additional profile"}
                  </h3>

                  <p className="mt-3 whitespace-pre-line leading-7 text-gray-700">
                    {item.description || "No description supplied."}
                  </p>

                  {item.source && (
                    <p className="mt-2 text-xs text-gray-500">
                      Source: {item.source}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              No additional scientific profiles are currently available.
            </p>
          )}
        </Section>

        {/* IMAGE COLLECTION */}
        <Section
          title="Botanical image collection"
          description="Images associated with this record in the available database."
        >
          {images.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {images.slice(0, 30).map((item, index) => (
                <article
                  key={`${item.identifier}-${index}`}
                  className="overflow-hidden rounded-2xl border border-gray-100"
                >
                  <img
                    src={item.identifier}
                    alt={item.title || plant.scientificName || "Plant image"}
                    loading="lazy"
                    className="h-56 w-full object-cover"
                  />

                  <div className="p-4">
                    <p className="font-semibold">
                      {item.title || "Botanical image"}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Creator: {item.creator || "Not recorded"}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Licence: {item.license || "Not specified"}
                    </p>

                    {item.identifier && (
                      <a
                        href={item.identifier}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-block text-sm text-purple-700 underline"
                      >
                        View original image
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              No images are currently available for this record.
            </p>
          )}
        </Section>

        {/* REFERENCES */}
        <Section
          title="Scientific references"
          description="References and source information supplied by the botanical record."
        >
          {references.length > 0 ? (
            <div className="space-y-4">
              {references.slice(0, 100).map((item, index) => (
                <article
                  key={`${item.identifier}-${index}`}
                  className="border-b border-gray-100 pb-4 last:border-0"
                >
                  <p className="leading-7 text-gray-700">
                    {item.citation ||
                      item.title ||
                      item.identifier ||
                      "Scientific reference"}
                  </p>

                  {item.identifier &&
                    /^https?:\/\//i.test(item.identifier) && (
                      <a
                        href={item.identifier}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-block text-sm text-purple-700 underline"
                      >
                        Open reference
                      </a>
                    )}
                </article>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              No separate references are currently listed in this record.
            </p>
          )}

          <div className="mt-7 border-t border-gray-100 pt-6">
            <p className="text-sm text-gray-600">
              Main taxonomic data source:
            </p>

            <a
              href={`https://www.gbif.org/species/${key}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-purple-700 underline"
            >
              Open this record on GBIF
            </a>
          </div>
        </Section>

        {/* PLANT VIDEO CENTRE */}
        <section className="mt-10 rounded-3xl bg-[#241638] p-8 text-white md:p-10">
          <h2 className="text-2xl font-bold">
            Plant Video Learning Centre
          </h2>

          <p className="mt-4 max-w-2xl leading-8 text-purple-100">
            This section is dedicated to educational videos specifically
            about {plant.canonicalName || plant.scientificName}.
            Each plant profile will have its own matching learning resource.
          </p>

          <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-5">
            <p className="font-semibold">
              Video for {plant.canonicalName || plant.scientificName}
            </p>

            <p className="mt-2 text-sm leading-7 text-purple-100">
              No verified video is currently listed for this plant.
              A matching educational video will appear here when a suitable
              source has been checked.
            </p>
          </div>
        </section>

        {/* DATA LIMITATIONS */}
        <section className="mt-8 rounded-2xl border border-purple-100 bg-white p-6">
          <h2 className="font-bold">About this botanical record</h2>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            PHYTO-NET presents information returned by the connected GBIF
            record. Available details differ between plants. Missing
            information does not mean that the plant has no such
            characteristics; it means that the connected record does not
            currently provide that information.
          </p>
        </section>

        <footer className="mt-12 border-t border-gray-200 py-7 text-sm text-gray-500">
          PHYTO-NET · Global Plant Knowledge Network · Record key: {key}
        </footer>
      </div>
    </main>
  );
}
