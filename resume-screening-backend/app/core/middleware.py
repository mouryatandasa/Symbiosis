"""Custom middleware: audit logging and request ID injection."""

import time
import uuid
from datetime import datetime, timezone

from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import Response
import structlog

from app.db.mongodb import mongodb

logger = structlog.get_logger()


class AuditLogMiddleware(BaseHTTPMiddleware):
    """
    Logs every request with method, path, status, and latency.
    Writes mutating requests (POST/PUT/PATCH/DELETE) to audit_logs collection.
    """

    async def dispatch(
        self, request: Request, call_next: RequestResponseEndpoint
    ) -> Response:
        # Attach request ID
        request_id = str(uuid.uuid4())
        request.state.request_id = request_id

        start_time = time.perf_counter()

        response = await call_next(request)

        latency_ms = round((time.perf_counter() - start_time) * 1000, 2)

        # Log every request
        logger.info(
            "request",
            request_id=request_id,
            method=request.method,
            path=request.url.path,
            status=response.status_code,
            latency_ms=latency_ms,
            client=request.client.host if request.client else "unknown",
        )

        # Write audit log for mutating operations
        if request.method in ("POST", "PUT", "PATCH", "DELETE"):
            if mongodb.db is not None:
                try:
                    await mongodb.db.audit_logs.insert_one(
                        {
                            "request_id": request_id,
                            "user_id": None,  # populated by route if needed
                            "action": f"{request.method} {request.url.path}",
                            "resource_type": _extract_resource(request.url.path),
                            "resource_id": None,
                            "details": {
                                "method": request.method,
                                "path": request.url.path,
                                "status_code": response.status_code,
                                "latency_ms": latency_ms,
                            },
                            "ip_address": (
                                request.client.host if request.client else None
                            ),
                            "user_agent": request.headers.get("user-agent"),
                            "timestamp": datetime.now(timezone.utc),
                        }
                    )
                except Exception:
                    # Never let audit logging crash the request
                    logger.warning("Failed to write audit log", exc_info=True)

        # Attach request ID to response headers
        response.headers["X-Request-ID"] = request_id
        return response


def _extract_resource(path: str) -> str:
    """Extract the primary resource type from the URL path."""
    parts = path.strip("/").split("/")
    # /api/v1/resumes/xxx -> "resumes"
    if len(parts) >= 3:
        return parts[2]
    return "unknown"
