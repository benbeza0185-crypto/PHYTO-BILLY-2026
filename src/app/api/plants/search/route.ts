
import { NextResponse } from "next/server";

const GBIF_API = "https://api.gbif.org/v1";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get("q")?.trim();
  const page = Math.max(
    0,
    Number(searchParams.get("page") ?? 0) || 0
  );

  const limit = Math.min(
    50,
    Math.max(1, Number(searchParams.get("limit") ?? 20) || 20)
  );

  if (!query || query.length < 2) {
    return NextResponse.json({
      platform: "PHYTO-NET",
      results: [],
      count: 0,
      page,
      limit,
      message: "Enter at least two characters to search."
    });
  }

  try {
    const url = new URL(`${GBIF_API}/species/search`);

    url.searchParams.set("q", query);
    url.searchParams.set("highertaxonKey", "6");
    url.searchParams.set("limit", String(limit));
    url.searchParams.set("offset", String(page * limit));

    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json"
      },
      next: {
        revalidate: 3600
      }
    });

    if (!response.ok) {
      console.error("GBIF response:", response.status);

      return NextResponse.json(
        {
          platform: "PHYTO-NET",
          error: "The botanical database is temporarily unavailable."
        },
        { status: 502 }
      );
    }

    const data = await response.json();

    const results = (data.results ?? []).map((item: any) => ({
      id: item.key,
      scientificName: item.scientificName ?? null,
      canonicalName: item.canonicalName ?? null,
      authorship: item.authorship ?? null,
      rank: item.rank ?? null,

      classification: {
        kingdom: item.kingdom ?? null,
        phylum: item.phylum ?? null,
        class: item.class ?? null,
        order: item.order ?? null,
        family: item.family ?? null,
        genus: item.genus ?? null,
        species: item.species ?? null
      },

      taxonomicStatus: item.taxonomicStatus ?? null,
      acceptedNameUsage: item.acceptedName ?? null,
      acceptedKey: item.acceptedUsageKey ?? item.key,

      source: "GBIF",
      sourceUrl: `https://www.gbif.org/species/${item.key}`
    }));

    return NextResponse.json(
      {
        platform: "PHYTO-NET",
        database: "Global Botanical Search",
        provider: "GBIF",
        query,
        count: data.count ?? 0,
        page,
        limit,
        totalPages: Math.ceil((data.count ?? 0) / limit),
        results
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          "Access-Control-Allow-Origin": "*"
        }
      }
    );

  } catch (error) {
    console.error("PHYTO-NET plant search error:", error);

    return NextResponse.json(
      {
        platform: "PHYTO-NET",
        error: "Unable to connect to the botanical database."
      },
      { status: 502 }
    );
  }
}
