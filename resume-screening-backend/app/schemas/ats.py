"""ATS result schemas."""

from typing import Dict, List, Optional
from pydantic import BaseModel
from app.models.ats import CategoryScores


class ATSResultResponse(BaseModel):
    id: str
    resume_id: str
    job_id: Optional[str] = None
    user_id: str
    overall_score: float
    category_scores: CategoryScores
    strengths: List[str]
    weaknesses: List[str]
    missing_keywords: List[str]
    missing_skills: List[str]
    recommendations: List[str]
    keyword_density: Dict[str, int]
    ai_summary: Optional[str] = None
    created_at: str
