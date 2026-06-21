"""Authentication router."""

from fastapi import APIRouter, Depends, HTTPException, status
from app.services.auth_service import auth_service
from app.schemas.auth import (
    RegisterRequest,
    LoginRequest,
    RefreshTokenRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    TokenResponse,
    AccessTokenResponse,
    UserResponse,
    MessageResponse
)
from app.core.dependencies import get_current_user

router = APIRouter()


@router.post("/register", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
async def register(schema: RegisterRequest):
    res = await auth_service.register_user(schema)
    return {"message": res.get("message", "User registered successfully")}


@router.post("/login", response_model=TokenResponse)
async def login(schema: LoginRequest):
    return await auth_service.login_user(schema)


@router.post("/refresh", response_model=AccessTokenResponse)
async def refresh(schema: RefreshTokenRequest):
    return await auth_service.refresh_tokens(schema.refresh_token)


@router.post("/logout", response_model=MessageResponse)
async def logout(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    await auth_service.logout_user(user_id)
    return {"message": "Logged out successfully"}


@router.get("/verify-email", response_model=MessageResponse)
async def verify_email(token: str):
    success = await auth_service.verify_email_token(token)
    if not success:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or expired verification token")
    return {"message": "Email verified successfully"}


@router.post("/forgot-password", response_model=MessageResponse)
async def forgot_password(schema: ForgotPasswordRequest):
    reset_token = await auth_service.forgot_password(schema.email)
    return {"message": f"Password reset email sent. Token: {reset_token}"}


@router.post("/reset-password", response_model=MessageResponse)
async def reset_password(schema: ResetPasswordRequest):
    success = await auth_service.reset_password(schema.token, schema.new_password)
    if not success:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Failed to reset password")
    return {"message": "Password reset successfully"}


@router.get("/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    return {
        "id": str(current_user["_id"]),
        "email": current_user["email"],
        "role": current_user["role"],
        "is_verified": current_user["is_verified"],
        "is_active": current_user["is_active"],
    }
