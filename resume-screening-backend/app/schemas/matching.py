"""Job matching schemas."""

from typing import List, Optional
from pydantic import BaseModel


class JobMatchDetail(BaseModel):
    skills_match: float
    experience_match: float
    education_match: float
    location_match: float
    ai_semantic_score: float
    overall_score: float


class RecommendedJobItem(BaseModel):
    job_id: str
    title: str
    company_name: str
    location: str
    job_type: str
    experience_level: str
    match_score: float
    match_tier: str  # "excellent", "strong", etc.


class RankedCandidateItem(BaseModel):
    candidate_id: str
    application_id: str
    first_name: str
    last_name: str
    email: str
    skills: List[str]
    experience_years: float
    match_score: float
    match_tier: str
    pipeline_stage: str
