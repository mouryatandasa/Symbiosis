"""Audit log models."""

from datetime import datetime
from typing import Any, Dict, Optional
from pydantic import BaseModel, Field


class AuditLogDB(BaseModel):
    """AuditLog document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    user_id: Optional[str] = None
    action: str  # e.g., "user.login", "resume.upload"
    resource_type: str  # e.g., "user", "resume", "job", "application"
    resource_id: Optional[str] = None
    details: Optional[Dict[str, Any]] = None
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
