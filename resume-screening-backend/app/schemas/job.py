"""Job schemas."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from app.utils.constants import JobStatus, JobType, ExperienceLevel
from app.models.job import SalaryRange


class JobCreateRequest(BaseModel):
    title: str = Field(..., min_length=2, max_length=150)
    description: str = Field(..., min_length=10)
    company_name: str = Field(..., min_length=2, max_length=100)
    location: str = Field(..., min_length=2, max_length=100)
    job_type: JobType
    experience_level: ExperienceLevel
    salary_range: Optional[SalaryRange] = None
    required_skills: List[str] = Field(..., min_length=1)
    preferred_skills: List[str] = Field(default_factory=list)
    required_experience_years: int = Field(..., ge=0)
    education_requirement: Optional[str] = None
    responsibilities: List[str] = Field(default_factory=list)
    benefits: List[str] = Field(default_factory=list)
    application_deadline: Optional[datetime] = None


class JobUpdateRequest(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=150)
    description: Optional[str] = Field(None, min_length=10)
    company_name: Optional[str] = Field(None, min_length=2, max_length=100)
    location: Optional[str] = Field(None, min_length=2, max_length=100)
    job_type: Optional[JobType] = None
    experience_level: Optional[ExperienceLevel] = None
    salary_range: Optional[SalaryRange] = None
    required_skills: Optional[List[str]] = None
    preferred_skills: Optional[List[str]] = None
    required_experience_years: Optional[int] = Field(None, ge=0)
    education_requirement: Optional[str] = None
    responsibilities: Optional[List[str]] = None
    benefits: Optional[List[str]] = None
    application_deadline: Optional[datetime] = None
    status: Optional[JobStatus] = None


class JobResponse(BaseModel):
    id: str
    recruiter_id: str
    title: str
    description: str
    company_name: str
    location: str
    job_type: JobType
    experience_level: ExperienceLevel
    salary_range: Optional[SalaryRange] = None
    required_skills: List[str]
    preferred_skills: List[str]
    required_experience_years: int
    education_requirement: Optional[str] = None
    responsibilities: List[str]
    benefits: List[str]
    application_deadline: Optional[str] = None
    status: JobStatus
    total_applications: int
    created_at: str
    updated_at: str
