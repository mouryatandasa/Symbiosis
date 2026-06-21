"""File storage service using Cloudinary with a local fallback for development."""

import os
import uuid
import cloudinary
import cloudinary.uploader
import structlog
from fastapi import UploadFile
from app.config import settings

logger = structlog.get_logger()


class FileService:
    """Service handling file uploads to Cloudinary or a local fallback."""

    def __init__(self):
        self.cloud_name = settings.CLOUDINARY_CLOUD_NAME
        self.api_key = settings.CLOUDINARY_API_KEY
        self.api_secret = settings.CLOUDINARY_API_SECRET
        self._use_cloudinary = False

        if self.cloud_name and self.api_key and self.api_secret:
            cloudinary.config(
                cloud_name=self.cloud_name,
                api_key=self.api_key,
                api_secret=self.api_secret,
                secure=True
            )
            self._use_cloudinary = True
            logger.info("Cloudinary storage service configured successfully")
        else:
            logger.warning("Cloudinary credentials missing. Falling back to local directory for file storage.")
            # Ensure local uploads directory exists
            self.local_upload_dir = os.path.join(os.getcwd(), "uploads")
            os.makedirs(self.local_upload_dir, exist_ok=True)

    async def upload_file(self, file: UploadFile, folder: str = "resumes") -> tuple[str, str]:
        """Upload a file.
        
        Returns:
            tuple[str, str]: (file_url, file_public_id)
        """
        filename = file.filename
        content = await file.read()
        
        # Reset file pointer for future reads
        await file.seek(0)
        
        if self._use_cloudinary:
            try:
                # Upload to Cloudinary using standard uploader
                result = cloudinary.uploader.upload(
                    content,
                    folder=folder,
                    public_id=f"{uuid.uuid4()}_{filename}",
                    resource_type="auto"
                )
                url = result.get("secure_url")
                public_id = result.get("public_id")
                logger.info("Uploaded file to Cloudinary", filename=filename, url=url, public_id=public_id)
                return url, public_id
            except Exception as e:
                logger.error("Cloudinary upload failed, attempting local fallback", error=str(e))
                # Fallback to local upload on error
                return self._upload_local(content, filename)
        else:
            return self._upload_local(content, filename)

    def _upload_local(self, content: bytes, filename: str) -> tuple[str, str]:
        """Upload to local filesystem for development/offline use."""
        unique_name = f"{uuid.uuid4()}_{filename}"
        file_path = os.path.join(self.local_upload_dir, unique_name)
        
        with open(file_path, "wb") as f:
            f.write(content)
        
        # In a real app, this URL would point to a serving endpoint like /static/uploads/...
        # For simplicity, we use the local filepath or a mock URL
        mock_url = f"/static/uploads/{unique_name}"
        logger.info("Uploaded file locally", filename=filename, path=file_path)
        return mock_url, unique_name

    async def delete_file(self, public_id: str) -> bool:
        """Delete a file using its public_id."""
        if self._use_cloudinary and not public_id.startswith("local_"):
            try:
                result = cloudinary.uploader.destroy(public_id)
                success = result.get("result") == "ok"
                logger.info("Deleted file from Cloudinary", public_id=public_id, success=success)
                return success
            except Exception as e:
                logger.error("Cloudinary file deletion failed", error=str(e))
                return False
        else:
            # Delete local file if it exists
            file_path = os.path.join(self.local_upload_dir, public_id)
            if os.path.exists(file_path):
                os.remove(file_path)
                logger.info("Deleted file locally", path=file_path)
                return True
            return False


# Singleton instance
file_service = FileService()
