"""ATS router."""

from fastapi import APIRouter, HTTPException
from app.services.ats_service import ats_service

router = APIRouter()


@router.post("/score/{resume_id}/job/{job_id}")
async def score_resume_against_job(resume_id: str, job_id: str):
    """Calculate and return an ATS score for a specific resume and job."""
    try:
        result = await ats_service.score_resume_against_job(resume_id, job_id)
        return {"message": "ATS scoring completed", "result": result}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/job/{job_id}/candidates")
async def get_job_candidates(job_id: str):
    """Get all candidates ranked for a specific job."""
    try:
        candidates = await ats_service.get_candidates_for_job(job_id)
        return candidates
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/improvements/{resume_id}")
async def get_improvements(resume_id: str):
    return {"message": f"Get improvements for resume {resume_id}"}


@router.get("/history")
async def get_history():
    return {"message": "Get ATS history"}
