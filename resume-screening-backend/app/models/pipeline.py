"""Recruitment pipeline tracking models."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from app.utils.constants import PipelineStage


class StageTransition(BaseModel):
    from_stage: Optional[PipelineStage] = None
    to_stage: PipelineStage
    changed_by: str  # user_id
    reason: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class RecruitmentPipelineDB(BaseModel):
    """RecruitmentPipeline document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    application_id: str
    job_id: str
    candidate_id: str
    transitions: List[StageTransition] = Field(default_factory=list)
    current_stage: PipelineStage = PipelineStage.APPLIED
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
