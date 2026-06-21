"""Messages router."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/conversations")
async def list_conversations():
    return {"message": "List conversations"}


@router.get("/conversations/{conv_id}")
async def get_conversation_messages(conv_id: str):
    return {"message": f"Get messages in conversation {conv_id}"}


@router.post("/send")
async def send_message():
    return {"message": "Send message"}


@router.patch("/{msg_id}/read")
async def mark_message_read(msg_id: str):
    return {"message": f"Mark message {msg_id} read"}
