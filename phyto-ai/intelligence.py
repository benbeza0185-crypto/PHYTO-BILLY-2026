from botanical_data import lookup_candidates


async def build_botanical_evidence(candidates: list[dict]):
    records = await lookup_candidates(candidates)

    evidence = []

    for candidate, record in zip(candidates, records):
        evidence.append({
            "visual_candidate": candidate,
            "taxonomy": record
        })

    return evidence


def format_evidence(evidence: list[dict]) -> str:
    lines = [
        "BOTANICAL IMAGE ANALYSIS",
        "The following results are visual candidate matches.",
        "They are not confirmed plant identifications.",
        ""
    ]

    for number, item in enumerate(evidence, start=1):
        candidate = item["visual_candidate"]
        taxonomy = item["taxonomy"]

        lines.extend([
            f"CANDIDATE {number}",
            f"Common name: {candidate['common_name']}",
            f"Scientific name: {candidate['scientific_name']}",
            f"Visual similarity: {candidate['similarity']}",
            "Similarity is not a probability."
        ])

        if taxonomy.get("found"):
            for field in [
                "kingdom",
                "phylum",
                "class",
                "order",
                "family",
                "genus",
                "species",
                "rank",
                "status",
                "matchType",
                "confidence"
            ]:
                if taxonomy.get(field) is not None:
                    lines.append(
                        f"GBIF {field}: {taxonomy[field]}"
                    )
        else:
            lines.append(
                "GBIF taxonomy: No matching record retrieved."
            )

        lines.append("")

    return "\n".join(lines)
