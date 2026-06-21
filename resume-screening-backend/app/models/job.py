"""Job models."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from app.utils.constants import JobStatus, JobType, ExperienceLevel


class SalaryRange(BaseModel):
    min: Optional[int] = None
    max: Optional[int] = None
    currency: str = "USD"


class JobDB(BaseModel):
    """Job document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    recruiter_id: str
    title: str
    description: str
    company_name: str
    location: str
    job_type: JobType
    experience_level: ExperienceLevel
    salary_range: Optional[SalaryRange] = None
    required_skills: List[str] = Field(default_factory=list)
    preferred_skills: List[str] = Field(default_factory=list)
    required_experience_years: int
    education_requirement: Optional[str] = None
    responsibilities: List[str] = Field(default_factory=list)
    benefits: List[str] = Field(default_factory=list)
    application_deadline: Optional[datetime] = None
    status: JobStatus = JobStatus.DRAFT
    total_applications: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
