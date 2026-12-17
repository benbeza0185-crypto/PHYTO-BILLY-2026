import os
import logging
import httpx
from pathlib import Path
from dotenv import load_dotenv

log = logging.getLogger("phyto.ai")

load_dotenv(Path(__file__).resolve().parent.parent / ".env.local")


async def ask_cloud_ai(system_prompt: str, user_prompt: str):
    providers = [
        {
            "name": "OpenRouter",
            "key": "OPENROUTER_API_KEY",
            "model": os.getenv("OPENROUTER_MODEL", "openrouter/free"),
            "url": "https://openrouter.ai/api/v1/chat/completions",
        },
        {
            "name": "Groq",
            "key": "GROQ_API_KEY",
            "model": os.getenv("GROQ_MODEL", "openai/gpt-oss-20b"),
            "url": "https://api.groq.com/openai/v1/chat/completions",
        },
    ]

    async with httpx.AsyncClient(timeout=60.0) as client:
        for provider in providers:
            key = os.getenv(provider["key"])
            model = provider["model"]

            if not key or not key.strip() or not model:
                continue

            try:
                response = await client.post(
                    provider["url"],
                    headers={"Authorization": f"Bearer {key}"},
                    json={
                        "model": model,
                        "messages": [
                            {"role": "system", "content": system_prompt},
                            {"role": "user", "content": user_prompt},
                        ],
                        "temperature": 0.2,
                        "max_tokens": 1600,
                        "stream": False,
                    },
                )
                response.raise_for_status()
                data = response.json()
                answer = data["choices"][0]["message"]["content"]

                if isinstance(answer, str) and answer.strip():
                    log.info("AI response provided by %s", provider["name"])
                    return answer.strip()

            except (httpx.HTTPError, ValueError, KeyError, IndexError):
                log.warning("%s unavailable; trying next provider", provider["name"])

    return None
