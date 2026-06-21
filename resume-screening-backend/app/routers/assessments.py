"""Assessments router."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/generate")
async def generate_assessment():
    return {"message": "Generate assessment"}


@router.get("/job/{job_id}")
async def list_job_assessments(job_id: str):
    return {"message": f"List assessments for job {job_id}"}


@router.get("/{assessment_id}")
async def get_assessment(assessment_id: str):
    return {"message": f"Get assessment {assessment_id}"}


@router.post("/{assessment_id}/start")
async def start_assessment(assessment_id: str):
    return {"message": f"Start assessment {assessment_id}"}


@router.post("/{assessment_id}/submit")
async def submit_assessment(assessment_id: str):
    return {"message": f"Submit assessment {assessment_id}"}


@router.get("/results/{result_id}")
async def get_assessment_result(result_id: str):
    return {"message": f"Get result {result_id}"}
