from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.models import OptimizationLevel, PromptCategory
from app.services.gemini_service import generate_optimized_prompt

router = APIRouter()


class GenerateRequest(BaseModel):
    """Request model for prompt optimization."""
    
    user_input: str = Field(..., min_length=1, description="The user's rough idea or request to optimize")
    optimization_level: OptimizationLevel = Field(
        default=OptimizationLevel.ADVANCED,
        description="Optimization level: basic (simple), advanced (detailed), or expert (comprehensive)"
    )
    category: PromptCategory = Field(
        default=PromptCategory.GENERAL,
        description="Category of the prompt for specialized optimization"
    )


@router.post("/generate")
def generate_response(payload: GenerateRequest) -> dict[str, str]:
    """
    Generate an optimized prompt from user input.
    
    The output is a professional prompt designed for another AI model to execute,
    not a direct answer to the user's question.
    """
    try:
        optimized_prompt = generate_optimized_prompt(
            user_input=payload.user_input,
            optimization_level=payload.optimization_level,
            category=payload.category,
        )
    except (ValueError, RuntimeError) as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

    return {"response": optimized_prompt}
