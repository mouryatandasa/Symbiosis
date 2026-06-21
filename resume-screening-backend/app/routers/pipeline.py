"""Pipeline router."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/job/{job_id}")
async def get_job_pipeline(job_id: str):
    return {"message": f"Get pipeline for job {job_id}"}


@router.get("/application/{app_id}")
async def get_application_pipeline(app_id: str):
    return {"message": f"Get pipeline history for application {app_id}"}


@router.get("/stats/{job_id}")
async def get_pipeline_stats(job_id: str):
    return {"message": f"Get stats for job pipeline {job_id}"}
