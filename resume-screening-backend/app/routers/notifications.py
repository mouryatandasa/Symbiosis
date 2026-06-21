"""Notifications router."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/")
async def list_notifications():
    return {"message": "List notifications"}


@router.get("/unread-count")
async def get_unread_count():
    return {"message": "Get unread count"}


@router.patch("/{notif_id}/read")
async def mark_as_read(notif_id: str):
    return {"message": f"Mark notification {notif_id} as read"}


@router.post("/mark-all-read")
async def mark_all_read():
    return {"message": "Mark all notifications as read"}
