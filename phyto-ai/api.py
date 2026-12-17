import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env.local")

import asyncio

import httpx

from fastapi import (
    FastAPI,
    HTTPException,
    UploadFile,
    File,
    Form
)
from fastapi.middleware.cors import CORSMiddleware

from config import (
    OLLAMA_CHAT_URL,
    OLLAMA_TAGS_URL,
    LANGUAGE_MODEL,
    MAX_IMAGE_BYTES,
)

from schemas import ChatRequest, ChatResponse
from prompts import SYSTEM_PROMPT, build_user_prompt
from ai_router import ask_cloud_ai
from recognize import recognize_image
from intelligence import (
    build_botanical_evidence,
    format_evidence,
)

app = FastAPI(
    title="PHYTO AI",
    description=(
        "PHYTO-NET Botanical Intelligence API "
        "with BioCLIP 2, GBIF and Qwen3."
    ),
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"]
)

chat_semaphore = asyncio.Semaphore(1)
image_semaphore = asyncio.Semaphore(1)


@app.get("/")
async def root():
    return {
        "name": "PHYTO AI",
        "platform": "PHYTO-NET",
        "status": "online",
        "version": "2.0.0",
        "language_model": LANGUAGE_MODEL,
        "vision_engine": "BioCLIP 2",
        "taxonomy_source": "GBIF",
        "endpoints": {
            "health": "/health",
            "chat": "/chat",
            "identify": "/identify",
            "docs": "/docs"
        }
    }


@app.get("/health")
async def health():
    ollama_status = "offline"
    model_available = False

    try:
        async with httpx.AsyncClient(timeout=3) as client:
            response = await client.get(OLLAMA_TAGS_URL)
            response.raise_for_status()

        ollama_status = "online"
        models = response.json().get("models", [])
        model_available = any(
            item.get("name", "").startswith(LANGUAGE_MODEL)
            for item in models
        )
    except (httpx.HTTPError, ValueError):
        pass

    return {
        "success": True,
        "api": "online",
        "providers": {
            "openrouter_configured": bool(os.getenv("OPENROUTER_API_KEY")),
            "groq_configured": bool(os.getenv("GROQ_API_KEY"))
        },
        "ollama": ollama_status,
        "language_model": LANGUAGE_MODEL,
        "model_available": model_available,
        "vision_engine": "BioCLIP 2",
        "vision_model_loaded": False,
        "taxonomy_source": "GBIF"
    }


async def ask_qwen(
    message: str,
    language: str = "English",
    detail: str = "detailed",
    context: str = ""
):
    prompt = build_user_prompt(
        message=message,
        language=language,
        detail=detail,
        context=context
    )

    try:
        async with chat_semaphore:
            async with httpx.AsyncClient(timeout=300) as client:
                result = await client.post(
                    OLLAMA_CHAT_URL,
                    json={
                        "model": LANGUAGE_MODEL,
                        "messages": [
                            {
                                "role": "system",
                                "content": SYSTEM_PROMPT
                            },
                            {
                                "role": "user",
                                "content": prompt
                            }
                        ],
                        "stream": False,
                        "options": {
                            "temperature": 0.2,
                            "num_ctx": 4096,
                            "num_predict": 1600
                        }
                    }
                )

                result.raise_for_status()
                data = result.json()

        answer = (
            data.get("message", {})
            .get("content", "")
            .strip()
        )

        if not answer:
            raise HTTPException(
                status_code=502,
                detail="Qwen3 returned an empty response."
            )

        return answer

    except httpx.HTTPError as error:
        raise HTTPException(
            status_code=503,
            detail=f"Language engine request failed: {error}"
        )




async def ask_best_ai(
    message: str,
    language: str = "English",
    detail: str = "detailed",
    context: str = ""
):
    prompt = build_user_prompt(
        message=message,
        language=language,
        detail=detail,
        context=context
    )

    cloud_answer = await ask_cloud_ai(SYSTEM_PROMPT, prompt)

    if cloud_answer:
        return cloud_answer

    # Preserve the existing local Qwen fallback.
    return await ask_qwen(
        message=message,
        language=language,
        detail=detail,
        context=context
    )


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    answer = await ask_best_ai(
        message=request.message,
        language=request.language,
        detail=request.detail,
        context=request.context
    )

    return ChatResponse(
        success=True,
        model="PHYTO-NET Multi-Provider AI",
        response=answer
    )


@app.post("/identify")
async def identify(
    image: UploadFile = File(...),
    question: str = Form(
        default=(
            "Analyze the plant image. Explain the leading "
            "visual candidates, their taxonomy and uncertainty."
        )
    ),
    language: str = Form(default="English"),
    detail: str = Form(default="detailed")
):
    allowed_types = {
        "image/jpeg",
        "image/png",
        "image/webp"
    }

    if image.content_type not in allowed_types:
        raise HTTPException(
            status_code=415,
            detail="Upload a JPEG, PNG or WebP image."
        )

    image_bytes = await image.read(MAX_IMAGE_BYTES + 1)

    if len(image_bytes) > MAX_IMAGE_BYTES:
        raise HTTPException(
            status_code=413,
            detail="Image exceeds the 10 MB upload limit."
        )

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image is empty."
        )

    try:
        async with image_semaphore:
            recognition = await asyncio.to_thread(
                recognize_image,
                image_bytes
            )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"BioCLIP recognition failed: {error}"
        )

    candidates = recognition["candidates"]

    evidence = await build_botanical_evidence(candidates)
    evidence_context = format_evidence(evidence)

    full_context = (
        evidence_context
        + "\n\n"
        + "IMAGE ANALYSIS LIMITATIONS:\n"
        + "\n".join(
            "- " + item
            for item in recognition["limitations"]
        )
    )

    interpretation = await ask_best_ai(
        message=question,
        language=language,
        detail=detail,
        context=full_context
    )

    return {
        "success": True,
        "engine": recognition["engine"],
        "candidate_count": recognition["candidate_count"],
        "candidates": candidates,
        "botanical_evidence": evidence,
        "interpretation": interpretation,
        "limitations": recognition["limitations"]
    }


@app.get("/models")
async def models():
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            response = await client.get(OLLAMA_TAGS_URL)
            response.raise_for_status()

        return {
            "success": True,
            "models": [
                item.get("name")
                for item in response.json().get("models", [])
            ],
            "language_model": LANGUAGE_MODEL,
            "vision_model": "BioCLIP 2"
        }

    except httpx.HTTPError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error)
        )
