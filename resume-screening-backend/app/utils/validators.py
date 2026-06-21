"""File and input validation utilities."""

import os
from fastapi import UploadFile

from app.utils.constants import (
    ALLOWED_RESUME_EXTENSIONS,
    MAX_RESUME_SIZE_BYTES,
    ALLOWED_IMAGE_EXTENSIONS,
    MAX_IMAGE_SIZE_BYTES,
)
from app.core.exceptions import FileUploadException, ValidationException


def validate_resume_file(file: UploadFile) -> None:
    """Validate a resume upload: extension and size."""
    if not file.filename:
        raise FileUploadException("No filename provided")

    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_RESUME_EXTENSIONS:
        raise FileUploadException(
            f"Invalid file type '{ext}'. Allowed: {', '.join(ALLOWED_RESUME_EXTENSIONS)}"
        )

    # Check file size (read content-length header or file size)
    if file.size and file.size > MAX_RESUME_SIZE_BYTES:
        max_mb = MAX_RESUME_SIZE_BYTES / (1024 * 1024)
        raise FileUploadException(
            f"File too large. Maximum size: {max_mb:.0f}MB"
        )


def validate_image_file(file: UploadFile) -> None:
    """Validate an image upload: extension and size."""
    if not file.filename:
        raise FileUploadException("No filename provided")

    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise FileUploadException(
            f"Invalid image type '{ext}'. Allowed: {', '.join(ALLOWED_IMAGE_EXTENSIONS)}"
        )

    if file.size and file.size > MAX_IMAGE_SIZE_BYTES:
        max_mb = MAX_IMAGE_SIZE_BYTES / (1024 * 1024)
        raise FileUploadException(
            f"Image too large. Maximum size: {max_mb:.0f}MB"
        )


def validate_password_strength(password: str) -> None:
    """Validate password meets minimum requirements."""
    if len(password) < 8:
        raise ValidationException("Password must be at least 8 characters long")
    if not any(c.isupper() for c in password):
        raise ValidationException(
            "Password must contain at least one uppercase letter"
        )
    if not any(c.islower() for c in password):
        raise ValidationException(
            "Password must contain at least one lowercase letter"
        )
    if not any(c.isdigit() for c in password):
        raise ValidationException("Password must contain at least one digit")


def validate_object_id(value: str) -> bool:
    """Check if a string is a valid MongoDB ObjectId."""
    from bson import ObjectId

    try:
        ObjectId(value)
        return True
    except Exception:
        return False
