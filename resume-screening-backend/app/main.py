"""FastAPI application entry point."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import structlog

from app.config import settings
from app.db.mongodb import connect_db, close_db
from app.db.indexes import create_indexes
from app.core.middleware import AuditLogMiddleware

# ── Routers ──────────────────────────────────────────────
from app.routers import (
    auth,
    users,
    resumes,
    ats,
    jobs,
    applications,
    assessments,
    matching,
    skill_gap,
    notifications,
    messages,
    interviews,
    pipeline,
    guidance,
    admin,
)

logger = structlog.get_logger()


@asynccontextmanager
async def lifespan(application: FastAPI):
    """Startup and shutdown events."""
    # Startup
    logger.info("Starting NexFind AI Backend", environment=settings.ENVIRONMENT)
    await connect_db()
    await create_indexes()
    logger.info("Database connected and indexes created")
    yield
    # Shutdown
    await close_db()
    logger.info("Database connection closed")


app = FastAPI(
    title=settings.APP_NAME,
    description="AI-Powered Resume Screening & Job Matching Platform",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
)

# ── Middleware ────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(AuditLogMiddleware)

# ── Route Registration ───────────────────────────────────
API_PREFIX = f"/api/{settings.API_VERSION}"

app.include_router(auth.router, prefix=f"{API_PREFIX}/auth", tags=["Authentication"])
app.include_router(users.router, prefix=f"{API_PREFIX}/users", tags=["Users"])
app.include_router(resumes.router, prefix=f"{API_PREFIX}/resumes", tags=["Resumes"])
app.include_router(ats.router, prefix=f"{API_PREFIX}/ats", tags=["ATS"])
app.include_router(jobs.router, prefix=f"{API_PREFIX}/jobs", tags=["Jobs"])
app.include_router(applications.router, prefix=f"{API_PREFIX}/applications", tags=["Applications"])
app.include_router(assessments.router, prefix=f"{API_PREFIX}/assessments", tags=["Assessments"])
app.include_router(matching.router, prefix=f"{API_PREFIX}/matching", tags=["Job Matching"])
app.include_router(skill_gap.router, prefix=f"{API_PREFIX}/skill-gap", tags=["Skill Gap"])
app.include_router(notifications.router, prefix=f"{API_PREFIX}/notifications", tags=["Notifications"])
app.include_router(messages.router, prefix=f"{API_PREFIX}/messages", tags=["Messages"])
app.include_router(interviews.router, prefix=f"{API_PREFIX}/interviews", tags=["Interviews"])
app.include_router(pipeline.router, prefix=f"{API_PREFIX}/pipeline", tags=["Pipeline"])
app.include_router(guidance.router, prefix=f"{API_PREFIX}/guidance", tags=["AI Guidance"])
app.include_router(admin.router, prefix=f"{API_PREFIX}/admin", tags=["Admin"])


# ── Health Check ─────────────────────────────────────────
@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint for monitoring."""
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
        "environment": settings.ENVIRONMENT,
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
