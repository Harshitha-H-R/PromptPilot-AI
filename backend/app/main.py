from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.generate import router as generate_router

app = FastAPI(
    title="PromptPilot AI Backend",
    description="FastAPI backend for PromptPilot AI",
    version="1.0.0",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:5175",
        "https://prompt-pilot-ai-delta.vercel.app",
        "https://prompt-pilot-pfb2k1j8u-harshitha-h-rs-projects.vercel.app",
    ],
    allow_credentials=True,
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
