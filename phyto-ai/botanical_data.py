import asyncio
import httpx

from config import GBIF_API


async def lookup_species(scientific_name: str):
    url = f"{GBIF_API}/species/match"

    try:
        async with httpx.AsyncClient(timeout=20) as client:
            response = await client.get(
                url,
                params={
                    "name": scientific_name,
                    "strict": "true"
                }
            )

            response.raise_for_status()
            data = response.json()

        if not data.get("usageKey"):
            return {
                "query": scientific_name,
                "found": False,
                "source": "GBIF",
                "message": "No matching GBIF taxonomic record found."
            }

        fields = [
            "usageKey",
            "scientificName",
            "canonicalName",
            "rank",
            "status",
            "confidence",
            "kingdom",
            "phylum",
            "class",
            "order",
            "family",
            "genus",
            "species",
            "matchType",
            "synonym"
        ]

        record = {
            key: data[key]
            for key in fields
            if key in data
        }

        record.update({
            "query": scientific_name,
            "found": True,
            "source": "GBIF"
        })

        return record

    except (httpx.HTTPError, ValueError) as error:
        return {
            "query": scientific_name,
            "found": False,
            "source": "GBIF",
            "error": str(error)
        }


async def lookup_candidates(candidates: list[dict]):
    tasks = [
        lookup_species(item["scientific_name"])
        for item in candidates
    ]

    return await asyncio.gather(*tasks)
