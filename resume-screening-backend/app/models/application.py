"""Application models."""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from app.utils.constants import ApplicationStatus, PipelineStage


class ApplicationDB(BaseModel):
    """Job Application document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    candidate_id: str
    job_id: str
    resume_id: str
    cover_letter: Optional[str] = None
    status: ApplicationStatus = ApplicationStatus.ACTIVE
    pipeline_stage: PipelineStage = PipelineStage.APPLIED
    ats_result_id: Optional[str] = None
    assessment_result_id: Optional[str] = None
    match_score: Optional[float] = None
    recruiter_notes: Optional[str] = None
    rejection_reason: Optional[str] = None
    applied_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
