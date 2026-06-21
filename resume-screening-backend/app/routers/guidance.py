"""Guidance router."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/ask")
async def ask_guidance():
    return {"message": "Ask guidance assistant"}


@router.get("/history")
async def get_guidance_history():
    return {"message": "Get guidance history"}


@router.delete("/history")
async def clear_guidance_history():
    return {"message": "Clear guidance history"}
