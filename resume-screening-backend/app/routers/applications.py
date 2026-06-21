"""Applications router."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/")
async def create_application():
    return {"message": "Create application"}


@router.get("/")
async def list_applications():
    return {"message": "List applications"}


@router.get("/job/{job_id}")
async def list_job_applications(job_id: str):
    return {"message": f"List applications for job {job_id}"}


@router.get("/{app_id}")
async def get_application(app_id: str):
    return {"message": f"Get application {app_id}"}


@router.patch("/{app_id}/stage")
async def update_application_stage(app_id: str):
    return {"message": f"Update stage for application {app_id}"}


@router.patch("/{app_id}/notes")
async def update_application_notes(app_id: str):
    return {"message": f"Update notes for application {app_id}"}


@router.post("/{app_id}/reject")
async def reject_application(app_id: str):
    return {"message": f"Reject application {app_id}"}
