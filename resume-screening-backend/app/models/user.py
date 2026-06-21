"""User and Profile models."""

from datetime import datetime
from typing import Any, List, Optional
from pydantic import BaseModel, EmailStr, Field
from app.utils.constants import UserRole


class UserDB(BaseModel):
    """User document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    email: EmailStr
    password_hash: str
    role: UserRole
    is_verified: bool = False
    is_active: bool = True
    verification_token: Optional[str] = None
    reset_token: Optional[str] = None
    reset_token_expires: Optional[datetime] = None
    refresh_token: Optional[str] = None
    last_login: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True


class EducationItem(BaseModel):
    institution: str
    degree: str
    field: str
    start_year: int
    end_year: Optional[int] = None
    gpa: Optional[float] = None


class WorkExperienceItem(BaseModel):
    company: str
    title: str
    start_date: str  # "YYYY-MM"
    end_date: Optional[str] = None
    description: str
    is_current: bool = False


class ProfileDB(BaseModel):
    """Profile document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    first_name: str
    last_name: str
    phone: Optional[str] = None
    avatar_url: Optional[str] = None
    headline: Optional[str] = None
    summary: Optional[str] = None
    location: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    skills: List[str] = Field(default_factory=list)
    experience_years: Optional[float] = None
    education: List[EducationItem] = Field(default_factory=list)
    work_experience: List[WorkExperienceItem] = Field(default_factory=list)
    certifications: List[str] = Field(default_factory=list)
    
    # Recruiter-specific fields
    company_name: Optional[str] = None
    company_domain: Optional[str] = None
    company_size: Optional[str] = None
    industry: Optional[str] = None
    
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
