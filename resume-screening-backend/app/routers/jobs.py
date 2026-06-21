"""Jobs router."""

from fastapi import APIRouter, Depends, HTTPException, Body
from typing import Dict, Any
from app.core.dependencies import get_current_user
from app.services.job_service import job_service
from app.utils.constants import Role

router = APIRouter()


@router.post("/")
async def create_job(
    job_data: Dict[str, Any] = Body(...),
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") != Role.RECRUITER.value:
        raise HTTPException(status_code=403, detail="Only recruiters can create jobs")
        
    recruiter_id = str(current_user["_id"])
    job = await job_service.create_job(job_data, recruiter_id)
    return {"message": "Job created successfully", "job": job}


@router.get("/")
async def list_jobs(search: str = None):
    """List all active published jobs for candidates, optionally filtered by search text."""
    jobs = await job_service.list_all_active_jobs(search)
    return jobs


@router.get("/my-jobs")
async def list_my_jobs(current_user: dict = Depends(get_current_user)):
    """List jobs created by the current recruiter."""
    if current_user.get("role") != Role.RECRUITER.value:
        raise HTTPException(status_code=403, detail="Only recruiters have my-jobs")
        
    recruiter_id = str(current_user["_id"])
    jobs = await job_service.list_jobs_by_recruiter(recruiter_id)
    return jobs


@router.get("/{job_id}")
async def get_job(job_id: str):
    job = await job_service.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.put("/{job_id}")
async def update_job(
    job_id: str,
    job_data: Dict[str, Any] = Body(...),
    current_user: dict = Depends(get_current_user)
):
    if current_user.get("role") != Role.RECRUITER.value:
        raise HTTPException(status_code=403, detail="Only recruiters can edit jobs")
        
    recruiter_id = str(current_user["_id"])
    job = await job_service.update_job(job_id, job_data, recruiter_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found or permission denied")
    return {"message": "Job updated successfully", "job": job}


@router.delete("/{job_id}")
async def delete_job(job_id: str, current_user: dict = Depends(get_current_user)):
    if current_user.get("role") != Role.RECRUITER.value:
        raise HTTPException(status_code=403, detail="Only recruiters can delete jobs")
        
    recruiter_id = str(current_user["_id"])
    success = await job_service.delete_job(job_id, recruiter_id)
    if not success:
        raise HTTPException(status_code=404, detail="Job not found or permission denied")
    return {"message": "Job deleted successfully"}


@router.get("/{job_id}/candidates")
async def get_job_candidates(job_id: str):
    return {"message": f"Get candidates for job {job_id}"}
