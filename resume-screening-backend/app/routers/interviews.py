"""Interviews router."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/schedule")
async def schedule_interview():
    return {"message": "Schedule interview"}


@router.get("/")
async def list_interviews():
    return {"message": "List interviews"}


@router.get("/{interview_id}")
async def get_interview(interview_id: str):
    return {"message": f"Get interview {interview_id}"}


@router.patch("/{interview_id}")
async def update_interview(interview_id: str):
    return {"message": f"Update interview {interview_id}"}


@router.patch("/{interview_id}/feedback")
async def add_interview_feedback(interview_id: str):
    return {"message": f"Add feedback for interview {interview_id}"}


@router.delete("/{interview_id}")
async def cancel_interview(interview_id: str):
    return {"message": f"Cancel interview {interview_id}"}
