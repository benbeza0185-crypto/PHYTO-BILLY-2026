from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=12000)
    detail: str = Field(default="detailed", max_length=30)
    language: str = Field(default="English", max_length=40)
    context: str = Field(default="", max_length=10000)


class ChatResponse(BaseModel):
    success: bool
    model: str
    response: str


class HealthResponse(BaseModel):
    success: bool
    api: str
    ollama: str
    language_model: str
    model_available: bool


class CandidateResult(BaseModel):
    common_name: str
    scientific_name: str
    similarity: float
    similarity_note: str


class IdentificationResponse(BaseModel):
    success: bool
    engine: str
    candidates: list[dict]
    botanical_evidence: list[dict]
    interpretation: str
    limitations: list[str]
