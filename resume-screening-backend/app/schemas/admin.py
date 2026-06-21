"""Admin schemas."""

from typing import Any, Dict, List, Optional
from pydantic import BaseModel
from app.utils.constants import UserRole
from app.models.audit import AuditLogDB


class UserRoleUpdateRequest(BaseModel):
    role: UserRole


class UserStatusUpdateRequest(BaseModel):
    is_active: bool


class PlatformOverviewStats(BaseModel):
    total_users: int
    total_candidates: int
    total_recruiters: int
    total_jobs: int
    total_applications: int
    total_resumes_parsed: int


class RecruiterActivityStats(BaseModel):
    recruiter_id: str
    first_name: str
    last_name: str
    company_name: Optional[str]
    jobs_posted: int
    active_jobs: int
    total_applications_received: int


class JobAnalyticsStats(BaseModel):
    job_id: str
    title: str
    company_name: str
    status: str
    applications_count: int
    avg_ats_score: float
    interviews_scheduled: int
