"""Async MongoDB client using Motor."""

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
import structlog

from app.config import settings

logger = structlog.get_logger()


class MongoDB:
    """Singleton MongoDB connection manager."""

    client: AsyncIOMotorClient | None = None
    db: AsyncIOMotorDatabase | None = None


mongodb = MongoDB()


async def connect_db() -> None:
    """Establish connection to MongoDB."""
    mongodb.client = AsyncIOMotorClient(settings.MONGODB_URL)
    mongodb.db = mongodb.client[settings.MONGODB_DB_NAME]
    # Verify connection
    await mongodb.client.admin.command("ping")
    logger.info(
        "Connected to MongoDB",
        url=settings.MONGODB_URL,
        database=settings.MONGODB_DB_NAME,
    )


async def close_db() -> None:
    """Close MongoDB connection."""
    if mongodb.client:
        mongodb.client.close()
        logger.info("MongoDB connection closed")


def get_database() -> AsyncIOMotorDatabase:
    """Get the database instance. Used as a dependency."""
    if mongodb.db is None:
        raise RuntimeError("Database not initialized. Call connect_db() first.")
    return mongodb.db


# ── Collection accessors ─────────────────────────────────
def get_collection(name: str):
    """Get a MongoDB collection by name."""
    return get_database()[name]


# Convenience accessors for all collections
def users_collection():
    return get_collection("users")

def profiles_collection():
    return get_collection("profiles")

def resumes_collection():
    return get_collection("resumes")

def jobs_collection():
    return get_collection("jobs")

def applications_collection():
    return get_collection("applications")

def ats_results_collection():
    return get_collection("ats_results")

def assessments_collection():
    return get_collection("assessments")

def assessment_results_collection():
    return get_collection("assessment_results")

def skill_gap_reports_collection():
    return get_collection("skill_gap_reports")

def notifications_collection():
    return get_collection("notifications")

def messages_collection():
    return get_collection("messages")

def interviews_collection():
    return get_collection("interviews")

def recruitment_pipeline_collection():
    return get_collection("recruitment_pipeline")

def audit_logs_collection():
    return get_collection("audit_logs")

def guidance_sessions_collection():
    return get_collection("guidance_sessions")
