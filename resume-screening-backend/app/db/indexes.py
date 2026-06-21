"""Create MongoDB indexes on application startup."""

import structlog
from pymongo import IndexModel, ASCENDING, DESCENDING, TEXT

from app.db.mongodb import get_database

logger = structlog.get_logger()


async def create_indexes() -> None:
    """Create all indexes for every collection."""
    db = get_database()

    # ── users ────────────────────────────────────────────
    await db.users.create_indexes([
        IndexModel([("email", ASCENDING)], unique=True),
        IndexModel([("role", ASCENDING)]),
        IndexModel([("is_active", ASCENDING)]),
    ])

    # ── profiles ─────────────────────────────────────────
    await db.profiles.create_indexes([
        IndexModel([("user_id", ASCENDING)], unique=True),
        IndexModel([("skills", ASCENDING)]),
        IndexModel([("location", ASCENDING)]),
    ])

    # ── resumes ──────────────────────────────────────────
    await db.resumes.create_indexes([
        IndexModel([("user_id", ASCENDING), ("is_active", ASCENDING)]),
        IndexModel([("parse_status", ASCENDING)]),
    ])

    # ── jobs ─────────────────────────────────────────────
    await db.jobs.create_indexes([
        IndexModel([("recruiter_id", ASCENDING)]),
        IndexModel([("status", ASCENDING)]),
        IndexModel([("required_skills", ASCENDING)]),
        IndexModel([("title", TEXT), ("description", TEXT)]),
    ])

    # ── applications ─────────────────────────────────────
    await db.applications.create_indexes([
        IndexModel(
            [("candidate_id", ASCENDING), ("job_id", ASCENDING)],
            unique=True,
        ),
        IndexModel([("job_id", ASCENDING), ("status", ASCENDING)]),
        IndexModel([("pipeline_stage", ASCENDING)]),
    ])

    # ── ats_results ──────────────────────────────────────
    await db.ats_results.create_indexes([
        IndexModel([("resume_id", ASCENDING)]),
        IndexModel([("user_id", ASCENDING)]),
        IndexModel([("job_id", ASCENDING)]),
        IndexModel([("overall_score", DESCENDING)]),
    ])

    # ── assessments ──────────────────────────────────────
    await db.assessments.create_indexes([
        IndexModel([("job_id", ASCENDING)]),
        IndexModel([("role_category", ASCENDING)]),
    ])

    # ── assessment_results ───────────────────────────────
    await db.assessment_results.create_indexes([
        IndexModel([("candidate_id", ASCENDING)]),
        IndexModel([("assessment_id", ASCENDING)]),
        IndexModel([("application_id", ASCENDING)]),
    ])

    # ── skill_gap_reports ────────────────────────────────
    await db.skill_gap_reports.create_indexes([
        IndexModel([("user_id", ASCENDING)]),
        IndexModel([("job_id", ASCENDING)]),
    ])

    # ── notifications ────────────────────────────────────
    await db.notifications.create_indexes([
        IndexModel([("user_id", ASCENDING), ("is_read", ASCENDING)]),
        IndexModel([("type", ASCENDING)]),
        IndexModel([("created_at", DESCENDING)]),
    ])

    # ── messages ─────────────────────────────────────────
    await db.messages.create_indexes([
        IndexModel([("conversation_id", ASCENDING), ("created_at", ASCENDING)]),
        IndexModel([("receiver_id", ASCENDING), ("is_read", ASCENDING)]),
    ])

    # ── interviews ───────────────────────────────────────
    await db.interviews.create_indexes([
        IndexModel([("candidate_id", ASCENDING)]),
        IndexModel([("recruiter_id", ASCENDING)]),
        IndexModel([("scheduled_at", ASCENDING)]),
        IndexModel([("application_id", ASCENDING)]),
    ])

    # ── recruitment_pipeline ─────────────────────────────
    await db.recruitment_pipeline.create_indexes([
        IndexModel([("application_id", ASCENDING)], unique=True),
        IndexModel([("job_id", ASCENDING), ("current_stage", ASCENDING)]),
    ])

    # ── audit_logs ───────────────────────────────────────
    await db.audit_logs.create_indexes([
        IndexModel([("user_id", ASCENDING)]),
        IndexModel([("action", ASCENDING)]),
        IndexModel([("timestamp", DESCENDING)]),
        IndexModel([("resource_type", ASCENDING), ("resource_id", ASCENDING)]),
    ])

    # ── guidance_sessions ────────────────────────────────
    await db.guidance_sessions.create_indexes([
        IndexModel([("user_id", ASCENDING)]),
        IndexModel([("created_at", DESCENDING)]),
    ])

    logger.info("All MongoDB indexes created")
