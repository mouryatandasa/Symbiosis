"""Application schemas."""

from typing import Optional
from pydantic import BaseModel, Field
from app.utils.constants import ApplicationStatus, PipelineStage


class ApplicationCreateRequest(BaseModel):
    job_id: str
    resume_id: Optional[str] = None
    cover_letter: Optional[str] = None


class ApplicationStageUpdateRequest(BaseModel):
    pipeline_stage: PipelineStage
    reason: Optional[str] = None


class ApplicationNotesUpdateRequest(BaseModel):
    recruiter_notes: str


class ApplicationRejectRequest(BaseModel):
    rejection_reason: str


class ApplicationResponse(BaseModel):
    id: str
    candidate_id: str
    job_id: str
    resume_id: str
    cover_letter: Optional[str] = None
    status: ApplicationStatus
    pipeline_stage: PipelineStage
    ats_result_id: Optional[str] = None
    assessment_result_id: Optional[str] = None
    match_score: Optional[float] = None
    recruiter_notes: Optional[str] = None
    rejection_reason: Optional[str] = None
    applied_at: str
    updated_at: str
    
    # Denormalized job details for listing applications
    job_title: Optional[str] = None
    company_name: Optional[str] = None
    candidate_name: Optional[str] = None
