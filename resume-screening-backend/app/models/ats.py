"""ATS Result models."""

from datetime import datetime
from typing import Dict, List, Optional
from pydantic import BaseModel, Field


class CategoryScores(BaseModel):
    skills_match: float
    experience_match: float
    education_match: float
    formatting: float
    keywords: float


class ATSResultDB(BaseModel):
    """ATS Result document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    resume_id: str
    job_id: Optional[str] = None
    user_id: str
    overall_score: float
    category_scores: CategoryScores
    strengths: List[str] = Field(default_factory=list)
    weaknesses: List[str] = Field(default_factory=list)
    missing_keywords: List[str] = Field(default_factory=list)
    missing_skills: List[str] = Field(default_factory=list)
    recommendations: List[str] = Field(default_factory=list)
    keyword_density: Dict[str, int] = Field(default_factory=dict)
    ai_summary: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
