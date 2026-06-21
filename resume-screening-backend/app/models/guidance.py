"""AI Guidance session models."""

from datetime import datetime
from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field


class GuidanceMessage(BaseModel):
    role: str  # "user" | "assistant"
    content: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class GuidanceContext(BaseModel):
    user_role: str
    current_page: Optional[str] = None
    user_status: Dict[str, Any] = Field(default_factory=dict)


class GuidanceSessionDB(BaseModel):
    """GuidanceSession document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    messages: List[GuidanceMessage] = Field(default_factory=list)
    context: GuidanceContext
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
