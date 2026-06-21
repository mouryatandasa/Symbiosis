"""Resume schemas."""

from typing import List, Optional
from pydantic import BaseModel
from app.utils.constants import ParseStatus
from app.models.resume import ParsedResumeData


class ResumeResponse(BaseModel):
    id: str
    user_id: str
    file_url: str
    file_name: str
    file_type: str
    file_size: int
    parsed_data: Optional[ParsedResumeData] = None
    is_active: bool
    parse_status: ParseStatus
    parse_error: Optional[str] = None
    version: int
    created_at: str
    updated_at: str


class ResumeUploadResponse(BaseModel):
    resume_id: str
    file_name: str
    parse_status: ParseStatus
    message: str
