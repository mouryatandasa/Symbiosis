"""Resume models."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from app.utils.constants import ParseStatus


class ParsedEducation(BaseModel):
    institution: Optional[str] = None
    degree: Optional[str] = None
    field: Optional[str] = None
    year: Optional[str] = None


class ParsedExperience(BaseModel):
    company: Optional[str] = None
    title: Optional[str] = None
    duration: Optional[str] = None
    description: Optional[str] = None


class ParsedProject(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    technologies: List[str] = Field(default_factory=list)


class ParsedResumeData(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    skills: List[str] = Field(default_factory=list)
    education: List[ParsedEducation] = Field(default_factory=list)
    experience: List[ParsedExperience] = Field(default_factory=list)
    certifications: List[str] = Field(default_factory=list)
    projects: List[ParsedProject] = Field(default_factory=list)
    total_experience_years: float = 0.0


class ResumeDB(BaseModel):
    """Resume document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    file_url: str
    file_public_id: str
    file_name: str
    file_type: str
    file_size: int
    raw_text: Optional[str] = None
    parsed_data: Optional[ParsedResumeData] = None
    is_active: bool = True
    parse_status: ParseStatus = ParseStatus.PENDING
    parse_error: Optional[str] = None
    version: int = 1
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
