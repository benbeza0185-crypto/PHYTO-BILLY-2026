import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env.local")

import asyncio
import httpx

from fastapi import FastAPI, HTTPException, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware

from config import OLLAMA_TAGS_URL, LANGUAGE_MODEL
from schemas import ChatRequest, ChatResponse
from prompts import SYSTEM_PROMPT, build_user_prompt
from ai_router import ask_cloud_ai
from recognize import recognize_image
from intelligence import build_botanical_evidence, format_evidence

app = FastAPI(
    title="PHYTO AI",
    description="PHYTO-NET cloud AI chat API. BioCLIP image recognition requires separate model hosting.",
    version="2.1.0",
)

frontend_origin = os.getenv(
    "FRONTEND_ORIGIN",
    "https://phyto-billy-2026.vercel.app",
).rstrip("/")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin, "http://localhost:3000"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

@app.get("/")
async def root():
    return {
        "name": "PHYTO AI",
        "platform": "PHYTO-NET",
        "status": "online",
        "version": "2.1.0",
        "chat_engine": "OpenRouter with Groq fallback",
        "image_recognition": "not_enabled_on_this_service",
        "taxonomy_source": "GBIF",
        "endpoints": {"health": "/health", "chat": "/chat", "identify": "/identify", "docs": "/docs"},
    }

@app.get("/health")
async def health():
    ollama_status = "offline"
    model_available = False

    try:
        async with httpx.AsyncClient(timeout=2) as client:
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
            "groq_configured": bool(os.getenv("GROQ_API_KEY")),
        },
        "ollama": ollama_status,
        "language_model": LANGUAGE_MODEL,
        "model_available": model_available,
        "image_recognition": "not_enabled_on_this_service",
        "taxonomy_source": "GBIF",
    }

async def ask_best_ai(
    message: str,
    language: str = "English",
    detail: str = "detailed",
    context: str = "",
):
    prompt = build_user_prompt(
        message=message,
        language=language,
        detail=detail,
        context=context,
    )
    cloud_answer = await ask_cloud_ai(SYSTEM_PROMPT, prompt)

    if cloud_answer:
        return cloud_answer

    raise HTTPException(
        status_code=503,
        detail="OpenRouter and Groq did not return an answer. Please try again later.",
    )

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    answer = await ask_best_ai(
        message=request.message,
        language=request.language,
        detail=request.detail,
        context=request.context,
    )
    return ChatResponse(
        success=True,
        model="PHYTO-NET Multi-Provider AI",
        response=answer,
    )

@app.post("/identify")
async def identify(
    image: UploadFile = File(...),
    question: str = Form(default="Analyze this plant photograph."),
    language: str = Form(default="English"),
    detail: str = Form(default="detailed"),
):
    raise HTTPException(
        status_code=503,
        detail="Plant image recognition is not enabled on this chat hosting service yet. The BioCLIP 2 model needs a separate host with sufficient memory.",
    )
