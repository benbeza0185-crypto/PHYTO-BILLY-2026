# PHYTO AI

PHYTO-NET botanical intelligence service.

## Engines

- BioCLIP 2: visual candidate matching.
- GBIF: taxonomic evidence retrieval.
- Qwen3 1.7B: instruction-following explanations.
- FastAPI: HTTP interface.

## Start

From the repository root:

```bash
source phyto-ai/.venv/bin/activate
uvicorn api:app --app-dir phyto-ai --host 0.0.0.0 --port 8000
```

Ollama must also be running.

## Endpoints

- GET /
- GET /health
- GET /models
- GET /docs
- POST /chat
- POST /identify

## Image identification

POST `/identify` as multipart form data.

Fields:

- image: JPEG, PNG or WebP
- question: optional question
- language: response language
- detail: requested detail

Maximum image size: 10 MB.

## Scientific limitations

BioCLIP results are candidate similarity rankings.
They are not probabilities or confirmed identifications.

The initial candidate collection is curated and limited.
A plant absent from the collection cannot be reliably
identified by this candidate comparison.

GBIF records provide taxonomic evidence, not proof
that the photographed plant is the matched species.

## Security

Configure CORS allow_origins to the actual website origin
before exposing this API publicly.

Use HTTPS, authentication, request limits and appropriate
server-side access controls before public deployment.
