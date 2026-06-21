"""Message schemas."""

from typing import List, Optional
from pydantic import BaseModel
from app.models.message import MessageAttachment


class MessageSendRequest(BaseModel):
    receiver_id: str
    content: str
    attachments: Optional[List[MessageAttachment]] = None


class MessageResponse(BaseModel):
    id: str
    conversation_id: str
    sender_id: str
    receiver_id: str
    content: str
    attachments: List[MessageAttachment]
    is_read: bool
    created_at: str


class ConversationResponse(BaseModel):
    conversation_id: str
    other_user_id: str
    other_user_name: str
    other_user_avatar: Optional[str] = None
    last_message: Optional[str] = None
    last_message_time: Optional[str] = None
    unread_count: int = 0
