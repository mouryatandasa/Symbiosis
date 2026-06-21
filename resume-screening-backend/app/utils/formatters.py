"""Response formatting utilities."""

from datetime import datetime, timezone
from typing import Any, Optional

from bson import ObjectId


def serialize_doc(doc: dict) -> dict:
    """Convert a MongoDB document to a JSON-serializable dict.

    Converts ObjectId to string and renames _id to id.
    """
    if doc is None:
        return {}
    result = {}
    for key, value in doc.items():
        if key == "_id":
            result["id"] = str(value)
        elif isinstance(value, ObjectId):
            result[key] = str(value)
        elif isinstance(value, datetime):
            result[key] = value.isoformat()
        elif isinstance(value, list):
            result[key] = [
                serialize_doc(item) if isinstance(item, dict) else
                str(item) if isinstance(item, ObjectId) else item
                for item in value
            ]
        elif isinstance(value, dict):
            result[key] = serialize_doc(value)
        else:
            result[key] = value
    return result


def serialize_docs(docs: list[dict]) -> list[dict]:
    """Serialize a list of MongoDB documents."""
    return [serialize_doc(doc) for doc in docs]


def paginated_response(
    items: list[dict],
    total: int,
    page: int,
    page_size: int,
) -> dict:
    """Create a standard paginated response."""
    return {
        "items": serialize_docs(items),
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": (total + page_size - 1) // page_size if page_size > 0 else 0,
    }


def success_response(
    message: str, data: Optional[Any] = None
) -> dict:
    """Create a standard success response."""
    response = {"success": True, "message": message}
    if data is not None:
        response["data"] = data
    return response


def utc_now() -> datetime:
    """Get current UTC datetime."""
    return datetime.now(timezone.utc)
