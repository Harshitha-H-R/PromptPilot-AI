from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.generate import router as generate_router

app = FastAPI(
    title="PromptPilot AI Backend",
    description="FastAPI backend for PromptPilot AI",
    version="1.0.0",
)

# TEMPORARY CORS (Debugging)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routes
app.include_router(generate_router)

# Root Endpoint
@app.get("/")
def read_root():
    return {
        "message": "PromptPilot AI Backend Running"
    }
