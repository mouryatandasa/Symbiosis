"""Skill Gap Report models."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from app.utils.constants import SkillImportance


class MissingSkillItem(BaseModel):
    skill: str
    importance: SkillImportance = SkillImportance.IMPORTANT
    proficiency_gap: str  # "beginner" | "intermediate" | "advanced"


class WeakAreaItem(BaseModel):
    area: str
    current_level: str
    target_level: str
    score: float


class LearningRecommendationItem(BaseModel):
    skill: str
    resource_type: str  # "course" | "book" | "project" | "certification"
    resource_name: str
    estimated_time: str
    priority: str  # "high" | "medium" | "low"


class RoadmapPhase(BaseModel):
    phase: int
    title: str
    duration: str
    skills_to_learn: List[str] = Field(default_factory=list)
    milestones: List[str] = Field(default_factory=list)


class SkillGapReportDB(BaseModel):
    """Skill Gap Report document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    resume_id: Optional[str] = None
    job_id: Optional[str] = None
    assessment_result_id: Optional[str] = None
    current_skills: List[str] = Field(default_factory=list)
    required_skills: List[str] = Field(default_factory=list)
    missing_skills: List[MissingSkillItem] = Field(default_factory=list)
    weak_areas: List[WeakAreaItem] = Field(default_factory=list)
    learning_recommendations: List[LearningRecommendationItem] = Field(default_factory=list)
    improvement_roadmap: List[RoadmapPhase] = Field(default_factory=list)
    overall_readiness_score: float = 0.0
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
