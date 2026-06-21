"""Job matching router."""

from fastapi import APIRouter

router = APIRouter()


@router.get("/recommendations")
async def get_recommendations():
    return {"message": "Get job recommendations"}


@router.get("/candidates/{job_id}")
async def get_ranked_candidates(job_id: str):
    return {"message": f"Get ranked candidates for job {job_id}"}


@router.post("/score")
async def score_self():
    return {"message": "Score self against job"}
