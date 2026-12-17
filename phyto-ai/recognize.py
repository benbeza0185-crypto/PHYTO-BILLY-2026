import io
import os
import sys
import threading
from pathlib import Path

# Set cache locations BEFORE importing torch or open_clip.
BASE_DIR = Path(__file__).resolve().parent
CACHE_DIR = BASE_DIR / ".cache"

os.environ.setdefault("HF_HOME", str(CACHE_DIR))
os.environ.setdefault("HF_HUB_CACHE", str(CACHE_DIR / "hub"))

from PIL import Image, ImageOps, UnidentifiedImageError

from config import (
    VISION_MODEL,
    MAX_IMAGE_PIXELS,
    TOP_CANDIDATES,
)

SPECIES = [
    ("Musa acuminata", "banana"),
    ("Musa balbisiana", "wild banana"),
    ("Coffea arabica", "arabica coffee"),
    ("Coffea canephora", "robusta coffee"),
    ("Zea mays", "maize"),
    ("Phaseolus vulgaris", "common bean"),
    ("Manihot esculenta", "cassava"),
    ("Solanum lycopersicum", "tomato"),
    ("Solanum tuberosum", "potato"),
    ("Mangifera indica", "mango"),
    ("Persea americana", "avocado"),
    ("Carica papaya", "papaya"),
    ("Ipomoea batatas", "sweet potato"),
    ("Oryza sativa", "rice"),
    ("Sorghum bicolor", "sorghum"),
    ("Glycine max", "soybean"),
    ("Theobroma cacao", "cocoa"),
    ("Eucalyptus globulus", "eucalyptus"),
    ("Citrus sinensis", "sweet orange"),
    ("Citrus limon", "lemon"),
    ("Ananas comosus", "pineapple"),
    ("Psidium guajava", "guava"),
    ("Passiflora edulis", "passion fruit"),
    ("Hibiscus rosa-sinensis", "hibiscus"),
    ("Helianthus annuus", "sunflower"),
    ("Rosa chinensis", "rose"),
    ("Azadirachta indica", "neem"),
    ("Ficus carica", "fig"),
    ("Aloe vera", "aloe vera"),
    ("Ocimum basilicum", "basil"),
    ("Mentha spicata", "spearmint"),
    ("Allium cepa", "onion"),
    ("Daucus carota", "carrot"),
    ("Brassica oleracea", "cabbage"),
    ("Capsicum annuum", "pepper"),
    ("Cucumis sativus", "cucumber"),
    ("Cucurbita pepo", "pumpkin"),
    ("Arachis hypogaea", "groundnut"),
    ("Anacardium occidentale", "cashew"),
    ("Cocos nucifera", "coconut"),
    ("Elaeis guineensis", "oil palm"),
    ("Pinus sylvestris", "pine"),
    ("Quercus robur", "oak"),
    ("Mangifera indica", "mango tree"),
    ("Lactuca sativa", "lettuce"),
    ("Triticum aestivum", "wheat"),
    ("Hordeum vulgare", "barley"),
    ("Saccharum officinarum", "sugarcane"),
    ("Camellia sinensis", "tea"),
    ("Vitis vinifera", "grape"),
]

_model = None
_preprocess = None
_tokenizer = None
_model_lock = threading.Lock()
_inference_lock = threading.Lock()


def get_candidates():
    return SPECIES.copy()


def load_model():
    global _model, _preprocess, _tokenizer

    if _model is not None:
        return _model, _preprocess, _tokenizer

    with _model_lock:
        if _model is not None:
            return _model, _preprocess, _tokenizer

        import torch
        import open_clip

        torch.set_num_threads(2)

        model, _, preprocess = (
            open_clip.create_model_and_transforms(VISION_MODEL)
        )

        tokenizer = open_clip.get_tokenizer(VISION_MODEL)

        model.eval()

        _model = model
        _preprocess = preprocess
        _tokenizer = tokenizer

    return _model, _preprocess, _tokenizer


def validate_image(image_bytes: bytes):
    if not image_bytes:
        raise ValueError("The uploaded image is empty.")

    try:
        with Image.open(io.BytesIO(image_bytes)) as original:
            if original.width * original.height > MAX_IMAGE_PIXELS:
                raise ValueError("The image dimensions are too large.")

            original.verify()

        with Image.open(io.BytesIO(image_bytes)) as original:
            image = ImageOps.exif_transpose(original).convert("RGB")

        return image

    except (UnidentifiedImageError, OSError) as error:
        raise ValueError(
            "The uploaded file is not a valid supported image."
        ) from error


def recognize_image(image_bytes: bytes, top_k: int = TOP_CANDIDATES):
    import torch

    image = validate_image(image_bytes)

    model, preprocess, tokenizer = load_model()

    candidates = SPECIES
    prompts = [
        f"a photograph of {scientific_name}, the {common_name} plant"
        for scientific_name, common_name in candidates
    ]

    image_tensor = preprocess(image).unsqueeze(0)
    text_tokens = tokenizer(prompts)

    with _inference_lock:
        with torch.inference_mode():
            image_features = model.encode_image(image_tensor)
            text_features = model.encode_text(text_tokens)

            image_features = image_features / (
                image_features.norm(dim=-1, keepdim=True)
            )

            text_features = text_features / (
                text_features.norm(dim=-1, keepdim=True)
            )

            similarities = (
                image_features @ text_features.T
            )[0]

            ranked = torch.argsort(
                similarities,
                descending=True
            )[:max(1, min(top_k, len(candidates)))]

            results = []

            for index in ranked.tolist():
                scientific_name, common_name = candidates[index]

                results.append({
                    "common_name": common_name.title(),
                    "scientific_name": scientific_name,
                    "similarity": round(
                        float(similarities[index].item()), 4
                    ),
                    "similarity_note": (
                        "Visual similarity score; not a probability."
                    )
                })

    return {
        "engine": "BioCLIP 2",
        "candidate_count": len(candidates),
        "candidates": results,
        "limitations": [
            "Only the configured candidate species were compared.",
            "The correct plant may not be in the candidate collection.",
            "Similarity scores are not identification probabilities.",
            "Visual similarity does not establish species identity.",
            "A photograph may not show enough diagnostic features."
        ]
    }


def recognize_file(image_path: str):
    path = Path(image_path)

    if not path.is_file():
        raise FileNotFoundError(f"Image not found: {path}")

    return recognize_image(path.read_bytes())


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python phyto-ai/recognize.py image.jpg")
        raise SystemExit(1)

    try:
        result = recognize_file(sys.argv[1])

        print("\n===== PHYTO AI IMAGE RESULTS =====")

        for number, candidate in enumerate(
            result["candidates"], start=1
        ):
            print(f"{number}. {candidate['common_name']}")
            print(
                "   Scientific name:",
                candidate["scientific_name"]
            )
            print(
                "   Similarity:",
                candidate["similarity"]
            )

        print("\nIMPORTANT:")
        for limitation in result["limitations"]:
            print("-", limitation)

    except Exception as error:
        print("Recognition failed:", error)
        raise SystemExit(1)
