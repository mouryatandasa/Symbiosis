"""Recruitment pipeline schemas."""

from typing import List, Optional
from pydantic import BaseModel
from app.models.pipeline import StageTransition
from app.utils.constants import PipelineStage


class PipelineResponse(BaseModel):
    id: str
    application_id: str
    job_id: str
    candidate_id: str
    transitions: List[StageTransition]
    current_stage: PipelineStage
    created_at: str
    updated_at: str


class PipelineStageStats(BaseModel):
    stage: PipelineStage
    count: int
    percentage: float
