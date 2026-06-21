"""Skill gap analysis schemas."""

from typing import List, Optional
from pydantic import BaseModel
from app.models.skill_gap import MissingSkillItem, WeakAreaItem, LearningRecommendationItem, RoadmapPhase


class SkillGapReportResponse(BaseModel):
    id: str
    user_id: str
    resume_id: Optional[str] = None
    job_id: Optional[str] = None
    assessment_result_id: Optional[str] = None
    current_skills: List[str]
    required_skills: List[str]
    missing_skills: List[MissingSkillItem]
    weak_areas: List[WeakAreaItem]
    learning_recommendations: List[LearningRecommendationItem]
    improvement_roadmap: List[RoadmapPhase]
    overall_readiness_score: float
    created_at: str
