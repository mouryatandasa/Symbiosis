"""User service handling profile retrieval and updates."""

from typing import Dict, Any
from bson import ObjectId
import structlog

from app.db.mongodb import profiles_collection, users_collection
from app.core.exceptions import NotFoundException
from app.schemas.user import ProfileUpdateRequest
from app.utils.formatters import utc_now

logger = structlog.get_logger()


class UserService:
    """Service to handle user profile logic."""

    async def get_profile_by_user_id(self, user_id: str) -> Dict[str, Any]:
        """Fetch the profile document for a specific user ID."""
        profile = await profiles_collection().find_one({"user_id": user_id})
        if not profile:
            raise NotFoundException("Profile", user_id)
        
        # Format dates to string for Pydantic response
        profile["id"] = str(profile["_id"])
        profile["created_at"] = profile["created_at"].isoformat() if "created_at" in profile else ""
        profile["updated_at"] = profile["updated_at"].isoformat() if "updated_at" in profile else ""
        return profile

    async def update_profile(self, user_id: str, schema: ProfileUpdateRequest) -> Dict[str, Any]:
        """Update the profile document for a user."""
        profile = await profiles_collection().find_one({"user_id": user_id})
        if not profile:
            raise NotFoundException("Profile", user_id)

        update_data = schema.model_dump(exclude_unset=True, exclude_none=True)
        if not update_data:
            return await self.get_profile_by_user_id(user_id)

        update_data["updated_at"] = utc_now()

        await profiles_collection().update_one(
            {"user_id": user_id},
            {"$set": update_data}
        )
        
        logger.info("Profile updated", user_id=user_id)
        return await self.get_profile_by_user_id(user_id)


# Singleton instance
user_service = UserService()
