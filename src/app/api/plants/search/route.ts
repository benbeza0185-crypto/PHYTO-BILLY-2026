
import { NextResponse } from "next/server";

const GBIF_API = "https://api.gbif.org/v1";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json({
      results: [],
      count: 0,
    });
  }

  try {
    const url = new URL(`${GBIF_API}/species/search`);

    url.searchParams.set("q", query);
    url.searchParams.set("highertaxonKey", "6");
    url.searchParams.set("limit", "20");

    const response = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("GBIF response status:", response.status);

      return NextResponse.json(
        { error: "The plant database returned an error." },
        { status: 502 }
      );
    }

    const data = await response.json();

    const results = (data.results ?? []).map((item: any) => ({
      key: item.key,
      scientificName: item.scientificName,
      canonicalName: item.canonicalName,
      rank: item.rank,
      family: item.family ?? null,
      kingdom: item.kingdom ?? null,
      status: item.taxonomicStatus ?? null,
      acceptedKey: item.acceptedUsageKey ?? item.key,
    }));

    return NextResponse.json({
      results,
      count: data.count ?? 0,
    });
  } catch (error) {
    console.error("PHYTO-NET search error:", error);

    return NextResponse.json(
      { error: "Unable to connect to the plant database." },
      { status: 502 }
    );
  }
}
