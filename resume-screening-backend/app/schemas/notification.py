"""Notification schemas."""

from typing import Any, Dict, Optional
from pydantic import BaseModel
from app.utils.constants import NotificationType


class NotificationResponse(BaseModel):
    id: str
    user_id: str
    type: NotificationType
    title: str
    message: str
    data: Optional[Dict[str, Any]] = None
    is_read: bool
    created_at: str


class UnreadCountResponse(BaseModel):
    unread_count: int
