"""Interview models."""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from app.utils.constants import InterviewType, InterviewStatus


class InterviewDB(BaseModel):
    """Interview document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    application_id: str
    job_id: str
    candidate_id: str
    recruiter_id: str
    scheduled_at: datetime
    duration_minutes: int = 30
    interview_type: InterviewType = InterviewType.VIDEO
    meeting_link: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None
    status: InterviewStatus = InterviewStatus.SCHEDULED
    feedback: Optional[str] = None
    rating: Optional[int] = None  # 1-5 stars
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
