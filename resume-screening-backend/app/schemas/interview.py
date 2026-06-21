"""Interview schemas."""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from app.utils.constants import InterviewType, InterviewStatus


class InterviewScheduleRequest(BaseModel):
    application_id: str
    scheduled_at: datetime
    duration_minutes: int = 30
    interview_type: InterviewType = InterviewType.VIDEO
    meeting_link: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None


class InterviewUpdateRequest(BaseModel):
    scheduled_at: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    interview_type: Optional[InterviewType] = None
    meeting_link: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None
    status: Optional[InterviewStatus] = None


class InterviewFeedbackRequest(BaseModel):
    feedback: str
    rating: int = Field(..., ge=1, le=5)


class InterviewResponse(BaseModel):
    id: str
    application_id: str
    job_id: str
    candidate_id: str
    recruiter_id: str
    scheduled_at: str
    duration_minutes: int
    interview_type: InterviewType
    meeting_link: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None
    status: InterviewStatus
    feedback: Optional[str] = None
    rating: Optional[int] = None
    created_at: str
    updated_at: str
    
    # Optional metadata
    candidate_name: Optional[str] = None
    job_title: Optional[str] = None
