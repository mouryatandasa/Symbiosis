"""Skill gap router."""

from fastapi import APIRouter

router = APIRouter()


@router.post("/analyze")
async def analyze_skill_gap():
    return {"message": "Analyze skill gap"}


@router.get("/reports")
async def list_reports():
    return {"message": "List reports"}


@router.get("/reports/{report_id}")
async def get_report(report_id: str):
    return {"message": f"Get report {report_id}"}


@router.get("/roadmap/{report_id}")
async def get_roadmap(report_id: str):
    return {"message": f"Get roadmap {report_id}"}
