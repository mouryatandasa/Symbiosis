"""Message models for internal chat."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field


class MessageAttachment(BaseModel):
    url: str
    file_name: str
    file_type: str


class MessageDB(BaseModel):
    """Message document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    conversation_id: str  # Format: "smallerUserId_largerUserId"
    sender_id: str
    receiver_id: str
    content: str
    attachments: List[MessageAttachment] = Field(default_factory=list)
    is_read: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
