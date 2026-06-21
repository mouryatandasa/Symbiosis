"""Custom exception classes and FastAPI exception handlers."""

from fastapi import HTTPException, status


class AppException(HTTPException):
    """Base application exception."""

    def __init__(self, detail: str, status_code: int = 400):
        super().__init__(status_code=status_code, detail=detail)


class NotFoundException(AppException):
    """Resource not found."""

    def __init__(self, resource: str = "Resource", resource_id: str = ""):
        detail = f"{resource} not found"
        if resource_id:
            detail = f"{resource} with ID '{resource_id}' not found"
        super().__init__(detail=detail, status_code=status.HTTP_404_NOT_FOUND)


class DuplicateException(AppException):
    """Duplicate resource conflict."""

    def __init__(self, detail: str = "Resource already exists"):
        super().__init__(detail=detail, status_code=status.HTTP_409_CONFLICT)


class UnauthorizedException(AppException):
    """Authentication failure."""

    def __init__(self, detail: str = "Invalid credentials"):
        super().__init__(detail=detail, status_code=status.HTTP_401_UNAUTHORIZED)


class ForbiddenException(AppException):
    """Authorization failure."""

    def __init__(self, detail: str = "Access denied"):
        super().__init__(detail=detail, status_code=status.HTTP_403_FORBIDDEN)


class ValidationException(AppException):
    """Input validation failure."""

    def __init__(self, detail: str = "Validation error"):
        super().__init__(
            detail=detail, status_code=status.HTTP_422_UNPROCESSABLE_ENTITY
        )


class FileUploadException(AppException):
    """File upload failure."""

    def __init__(self, detail: str = "File upload failed"):
        super().__init__(detail=detail, status_code=status.HTTP_400_BAD_REQUEST)


class AIServiceException(AppException):
    """AI/Gemini service failure."""

    def __init__(self, detail: str = "AI service unavailable"):
        super().__init__(
            detail=detail, status_code=status.HTTP_503_SERVICE_UNAVAILABLE
        )
