"""Users router."""

from fastapi import APIRouter, Depends, HTTPException, status
from app.services.user_service import user_service
from app.schemas.user import ProfileUpdateRequest, ProfileResponse
from app.core.dependencies import get_current_user

router = APIRouter()


@router.get("/me/profile", response_model=ProfileResponse)
async def get_my_profile(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    return await user_service.get_profile_by_user_id(user_id)


@router.put("/me/profile", response_model=ProfileResponse)
async def update_my_profile(schema: ProfileUpdateRequest, current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    return await user_service.update_profile(user_id, schema)


@router.patch("/me/profile/avatar")
async def upload_avatar():
    return {"message": "Upload avatar"}


@router.put("/change-password")
async def change_password():
    return {"message": "Change password"}


@router.get("/{user_id}")
async def get_user(user_id: str):
    return {"message": f"Get user {user_id}"}


@router.get("/")
async def list_users():
    return {"message": "List users"}


@router.patch("/{user_id}/status")
async def update_user_status(user_id: str):
    return {"message": f"Update status for user {user_id}"}
