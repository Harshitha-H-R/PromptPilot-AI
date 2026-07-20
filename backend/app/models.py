from enum import Enum


class OptimizationLevel(str, Enum):
    """Optimization levels for prompt refinement."""
    BASIC = "basic"
    ADVANCED = "advanced"
    EXPERT = "expert"


class PromptCategory(str, Enum):
    """Categories of prompts for specialized optimization."""
    CODING = "coding"
    MARKETING = "marketing"
    ACADEMIC = "academic"
    RESEARCH = "research"
    CREATIVE_WRITING = "creative_writing"
    BUSINESS = "business"
    GENERAL = "general"
