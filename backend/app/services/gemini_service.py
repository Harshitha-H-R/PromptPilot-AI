import os
import time
from pathlib import Path

from dotenv import load_dotenv
from google import genai

from app.models import OptimizationLevel, PromptCategory

# ==========================================================
# Load Environment Variables
# ==========================================================

BACKEND_ROOT = Path(__file__).resolve().parents[2]
ENV_PATH = BACKEND_ROOT / ".env"

load_dotenv(ENV_PATH)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY not found in backend/.env")

# ==========================================================
# Gemini Client
# ==========================================================

client = genai.Client(api_key=GEMINI_API_KEY)

MODEL_NAME = "gemini-3.5-flash"

# ==========================================================
# Load System Prompt
# ==========================================================

PROMPT_PATH = BACKEND_ROOT / "prompts" / "system_prompt.txt"

try:
    with open(PROMPT_PATH, "r", encoding="utf-8") as f:
        SYSTEM_PROMPT = f.read()

except Exception:
    SYSTEM_PROMPT = """
You are PromptPilot AI.

Your ONLY job is to convert user requests into optimized prompts.

Never answer the user's question directly.
Always return ONLY an optimized prompt.
"""

# ==========================================================
# Optimization Levels
# ==========================================================

OPTIMIZATION = {
    OptimizationLevel.BASIC:
        "Generate a concise optimized prompt.",

    OptimizationLevel.ADVANCED:
        "Generate a detailed optimized prompt with context, constraints and desired output.",

    OptimizationLevel.EXPERT:
        "Generate an expert-level prompt with role, objective, requirements, constraints, reasoning guidance and output format."
}

# ==========================================================
# Categories
# ==========================================================

CATEGORY = {
    PromptCategory.GENERAL:
        "General purpose.",

    PromptCategory.CODING:
        "Programming and software development.",

    PromptCategory.MARKETING:
        "Marketing and branding.",

    PromptCategory.ACADEMIC:
        "Academic learning and education.",

    PromptCategory.RESEARCH:
        "Scientific and technical research.",

    PromptCategory.CREATIVE_WRITING:
        "Creative writing and storytelling.",

    PromptCategory.BUSINESS:
        "Business, startups and entrepreneurship."
}

# ==========================================================
# Generate Prompt
# ==========================================================

def generate_optimized_prompt(
    user_input: str,
    optimization_level: OptimizationLevel,
    category: PromptCategory,
) -> str:

    prompt = f"""
{SYSTEM_PROMPT}

==========================================================
PROMPT OPTIMIZATION SETTINGS
==========================================================

Optimization Level:
{OPTIMIZATION[optimization_level]}

Category:
{CATEGORY[category]}

==========================================================
USER REQUEST
==========================================================

{user_input}

==========================================================
TASK
==========================================================

Transform the user's request into a professional AI prompt.

DO NOT answer the user's request.

Generate ONLY a prompt that another AI can execute.

==========================================================
OUTPUT FORMAT
==========================================================

# 🎭 ROLE

### Primary Role

### Expertise

--------------------------------------------------

# 🎯 GOAL

### Primary Objective

### Expected Outcome

### Success Criteria

--------------------------------------------------

# 🌍 CONTEXT

### Domain

### Scenario

### Target Audience

### Environment

### Background Information

--------------------------------------------------

# 📌 CONSTRAINTS

### Content Requirements

-

### Technical Requirements

-

### Quality Requirements

-

### Ethical Requirements

-

--------------------------------------------------

# 🎨 STYLE

### Tone

### Writing Style

### Creativity Level

### Language

### Readability

--------------------------------------------------

# 📤 OUTPUT FORMAT

### Structure

### Formatting

### Organization

### Additional Requirements

==========================================================

IMPORTANT RULES

1. Never answer the user's request.
2. Return ONLY the optimized prompt.
3. Use Markdown.
4. Fill every section.
5. Do not skip headings.
6. Produce professional-quality prompt engineering output.
"""

    last_error = None

    for attempt in range(3):

        try:

            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=prompt,
            )

            if hasattr(response, "text") and response.text:
                return response.text.strip()

            raise RuntimeError("Gemini returned an empty response.")

        except Exception as e:

            last_error = str(e)

            if "503" in last_error or "UNAVAILABLE" in last_error.upper():
                print(f"Gemini busy. Retrying ({attempt + 1}/3)...")
                time.sleep(3)
                continue

            raise RuntimeError(f"Gemini Error: {last_error}")

    raise RuntimeError(
        "Gemini servers are currently busy. Please try again in a few minutes."
    )
