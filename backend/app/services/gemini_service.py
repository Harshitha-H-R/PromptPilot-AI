import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai

from app.models import OptimizationLevel, PromptCategory

# ----------------------------------------------------
# Load Environment Variables
# ----------------------------------------------------

BACKEND_ROOT = Path(__file__).resolve().parents[2]
ENV_PATH = BACKEND_ROOT / ".env"

load_dotenv(ENV_PATH)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError("GEMINI_API_KEY not found in backend/.env")

# ----------------------------------------------------
# Gemini Client
# ----------------------------------------------------

client = genai.Client(api_key=GEMINI_API_KEY)

MODEL_NAME = "gemini-3.5-flash" 

# ----------------------------------------------------
# Load System Prompt
# ----------------------------------------------------

PROMPT_PATH = BACKEND_ROOT / "prompts" / "system_prompt.txt"

try:
    with open(PROMPT_PATH, "r", encoding="utf-8") as f:
        SYSTEM_PROMPT = f.read()

except Exception:
    SYSTEM_PROMPT = """
You are PromptPilot AI.

Your ONLY job is to convert user requests into optimized prompts.

Never answer the user's question directly.
Always return only an optimized prompt.
"""

# ----------------------------------------------------
# Optimization Levels
# ----------------------------------------------------

OPTIMIZATION = {
    OptimizationLevel.BASIC:
        "Generate a concise optimized prompt.",

    OptimizationLevel.ADVANCED:
        "Generate a detailed optimized prompt with context, constraints and desired output.",

    OptimizationLevel.EXPERT:
        "Generate an expert-level prompt with role, objective, requirements, constraints, reasoning guidance and output format."
}

# ----------------------------------------------------
# Categories
# ----------------------------------------------------

CATEGORY = {
    PromptCategory.GENERAL: "General purpose.",
    PromptCategory.CODING: "Programming and software development.",
    PromptCategory.MARKETING: "Marketing.",
    PromptCategory.ACADEMIC: "Academic.",
    PromptCategory.RESEARCH: "Research.",
    PromptCategory.CREATIVE_WRITING: "Creative writing.",
    PromptCategory.BUSINESS: "Business."
}
# ----------------------------------------------------
# Generate Optimized Prompt
# ----------------------------------------------------

def generate_optimized_prompt(
    user_input: str,
    optimization_level: OptimizationLevel,
    category: PromptCategory,
) -> str:

    prompt = f"""
{SYSTEM_PROMPT}

==========================================================
USER REQUEST
==========================================================

{user_input}

==========================================================
MANDATORY INSTRUCTIONS
==========================================================

Analyze the user's request.

Then generate the optimized prompt.

STRICTLY follow this hierarchy.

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

- ...

### Technical Requirements

- ...

### Quality Requirements

- ...

### Ethical Requirements

- ...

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

1. Every heading MUST appear.

2. Every subheading MUST appear.

3. Never skip any subsection.

4. Never merge two subsections.

5. Never write paragraphs where bullet points are expected.

6. Every subsection must contain meaningful content.

7. Return Markdown ONLY.

8. Do NOT answer the user's request.

9. Generate ONLY the optimized prompt.
"""
    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt,
        )

        if not response.text:
            raise RuntimeError("Gemini returned an empty response.")

        return response.text.strip()

    except Exception as e:
        raise RuntimeError(f"Gemini Error: {str(e)}")
