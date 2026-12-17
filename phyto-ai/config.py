import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
CACHE_DIR = BASE_DIR / ".cache"

os.environ.setdefault("HF_HOME", str(CACHE_DIR))
os.environ.setdefault("HF_HUB_CACHE", str(CACHE_DIR / "hub"))

OLLAMA_URL = os.getenv(
    "PHYTO_OLLAMA_URL",
    "http://127.0.0.1:11434"
)

OLLAMA_CHAT_URL = f"{OLLAMA_URL}/api/chat"
OLLAMA_TAGS_URL = f"{OLLAMA_URL}/api/tags"

LANGUAGE_MODEL = os.getenv(
    "PHYTO_LANGUAGE_MODEL",
    "qwen3:1.7b"
)

VISION_MODEL = "hf-hub:imageomics/bioclip-2"

GBIF_API = "https://api.gbif.org/v1"

MAX_IMAGE_BYTES = 10 * 1024 * 1024
MAX_IMAGE_PIXELS = 25_000_000
MAX_CHAT_LENGTH = 12000
MAX_CONTEXT_LENGTH = 10000

TOP_CANDIDATES = 5
