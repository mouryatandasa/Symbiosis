"""Authentication service handling registration, login, token refresh, and password reset."""

from datetime import datetime, timezone
from typing import Dict, Any, Optional
from bson import ObjectId
import structlog

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    generate_verification_token,
    generate_reset_token,
    decode_reset_token,
    decode_refresh_token,
)
from app.db.mongodb import users_collection, profiles_collection
from app.core.exceptions import DuplicateException, UnauthorizedException, NotFoundException
from app.schemas.auth import RegisterRequest, LoginRequest
from app.utils.formatters import utc_now

logger = structlog.get_logger()


class AuthService:
    """Service to handle authentication workflows."""

    async def register_user(self, schema: RegisterRequest) -> Dict[str, Any]:
        """Register a new user and create their empty profile."""
        # 1. Check if user already exists
        existing_user = await users_collection().find_one({"email": schema.email})
        if existing_user:
            raise DuplicateException(f"User with email '{schema.email}' already exists")

        # 2. Hash password and construct user doc
        hashed_pwd = hash_password(schema.password)
        now = utc_now()
        
        verification_token = generate_verification_token(schema.email)
        
        # User document
        user_doc = {
            "email": schema.email,
            "password_hash": hashed_pwd,
            "role": schema.role.value,
            "is_verified": False,  # requires email verification
            "is_active": True,
            "verification_token": verification_token,
            "reset_token": None,
            "reset_token_expires": None,
            "refresh_token": None,
            "last_login": None,
            "created_at": now,
            "updated_at": now,
        }
        
        user_result = await users_collection().insert_one(user_doc)
        user_id = str(user_result.inserted_id)

        # 3. Create user profile doc
        profile_doc = {
            "user_id": user_id,
            "first_name": schema.first_name,
            "last_name": schema.last_name,
            "phone": None,
            "avatar_url": None,
            "headline": None,
            "summary": None,
            "location": None,
            "linkedin_url": None,
            "github_url": None,
            "portfolio_url": None,
            "skills": [],
            "experience_years": 0.0,
            "education": [],
            "work_experience": [],
            "certifications": [],
            "company_name": None,
            "company_domain": None,
            "company_size": None,
            "industry": None,
            "created_at": now,
            "updated_at": now,
        }
        
        await profiles_collection().insert_one(profile_doc)
        
        logger.info("User registered successfully", email=schema.email, user_id=user_id)
        
        # In development, we return the token for testing convenience
        return {
            "user_id": user_id,
            "email": schema.email,
            "role": schema.role.value,
            "verification_token": verification_token,
            "message": "User registered successfully. Please verify your email."
        }

    async def login_user(self, schema: LoginRequest) -> Dict[str, Any]:
        """Authenticate user and issue JWT tokens."""
        # 1. Retrieve user
        user = await users_collection().find_one({"email": schema.email})
        if not user:
            raise UnauthorizedException("Invalid email or password")

        # 2. Verify password
        if not verify_password(schema.password, user["password_hash"]):
            raise UnauthorizedException("Invalid email or password")

        # 3. Check if user is active
        if not user.get("is_active", True):
            raise UnauthorizedException("User account is deactivated")

        # 4. Generate JWT tokens
        user_id_str = str(user["_id"])
        token_payload = {"sub": user_id_str, "role": user["role"]}
        
        access_token = create_access_token(token_payload)
        refresh_token = create_refresh_token(token_payload)

        # 5. Store refresh token in DB and update last_login
        now = utc_now()
        await users_collection().update_one(
            {"_id": user["_id"]},
            {
                "$set": {
                    "refresh_token": refresh_token,
                    "last_login": now,
                    "updated_at": now,
                }
            }
        )

        logger.info("User logged in", email=schema.email, user_id=user_id_str)

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": {
                "id": user_id_str,
                "email": user["email"],
                "role": user["role"],
                "is_verified": user["is_verified"],
                "is_active": user["is_active"]
            }
        }

    async def refresh_tokens(self, refresh_token: str) -> Dict[str, Any]:
        """Validate refresh token and issue a new access token."""
        # 1. Decode refresh token
        payload = decode_refresh_token(refresh_token)
        if not payload:
            raise UnauthorizedException("Invalid or expired refresh token")

        user_id = payload.get("sub")
        if not user_id:
            raise UnauthorizedException("Invalid refresh token payload")

        # 2. Verify token against DB
        user = await users_collection().find_one({"_id": ObjectId(user_id)})
        if not user or user.get("refresh_token") != refresh_token:
            raise UnauthorizedException("Refresh token is revoked or invalid")

        # 3. Generate new access token
        new_payload = {"sub": user_id, "role": user["role"]}
        access_token = create_access_token(new_payload)

        return {
            "access_token": access_token,
            "token_type": "bearer"
        }

    async def logout_user(self, user_id: str) -> None:
        """Revoke user's refresh token on logout."""
        await users_collection().update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"refresh_token": None, "updated_at": utc_now()}}
        )
        logger.info("User logged out", user_id=user_id)

    async def verify_email_token(self, token: str) -> bool:
        """Verify user's email using verification token."""
        # In a real app we'd decode the verification token or find by token
        user = await users_collection().find_one({"verification_token": token})
        if not user:
            return False

        await users_collection().update_one(
            {"_id": user["_id"]},
            {
                "$set": {
                    "is_verified": True,
                    "verification_token": None,
                    "updated_at": utc_now()
                }
            }
        )
        logger.info("Email verified", email=user["email"])
        return True

    async def forgot_password(self, email: str) -> str:
        """Generate reset password token and return it (normally sent via email)."""
        user = await users_collection().find_one({"email": email})
        if not user:
            # We don't reveal if user exists, but we throw error here or return success
            # To be simple and robust in dev, let's throw exception
            raise NotFoundException("User", email)

        reset_token = generate_reset_token(email)
        now = utc_now()
        # Set expiry to 1 hour from now
        from datetime import timedelta
        expiry = now + timedelta(hours=1)

        await users_collection().update_one(
            {"_id": user["_id"]},
            {
                "$set": {
                    "reset_token": reset_token,
                    "reset_token_expires": expiry,
                    "updated_at": now
                }
            }
        )
        logger.info("Password reset token generated", email=email)
        return reset_token

    async def reset_password(self, token: str, new_password: str) -> bool:
        """Reset password using the reset token."""
        user = await users_collection().find_one({"reset_token": token})
        if not user:
            raise UnauthorizedException("Invalid reset token")

        # Check token expiration
        expires = user.get("reset_token_expires")
        if expires and expires.replace(tzinfo=timezone.utc) < utc_now():
            raise UnauthorizedException("Reset token has expired")

        # Update password
        hashed_pwd = hash_password(new_password)
        await users_collection().update_one(
            {"_id": user["_id"]},
            {
                "$set": {
                    "password_hash": hashed_pwd,
                    "reset_token": None,
                    "reset_token_expires": None,
                    "updated_at": utc_now()
                }
            }
        )
        logger.info("Password reset successfully", email=user["email"])
        return True


# Singleton instance
auth_service = AuthService()
