"""Enums, constants, and shared types used across the application."""

from enum import Enum


# ── User Roles ───────────────────────────────────────────
class UserRole(str, Enum):
    CANDIDATE = "candidate"
    RECRUITER = "recruiter"
    ADMIN = "admin"


# ── Resume Parse Status ──────────────────────────────────
class ParseStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


# ── Job Status ───────────────────────────────────────────
class JobStatus(str, Enum):
    DRAFT = "draft"
    ACTIVE = "active"
    PAUSED = "paused"
    CLOSED = "closed"


# ── Job Type ─────────────────────────────────────────────
class JobType(str, Enum):
    FULL_TIME = "full-time"
    PART_TIME = "part-time"
    CONTRACT = "contract"
    INTERNSHIP = "internship"


# ── Experience Level ─────────────────────────────────────
class ExperienceLevel(str, Enum):
    ENTRY = "entry"
    MID = "mid"
    SENIOR = "senior"
    LEAD = "lead"


# ── Pipeline Stages ──────────────────────────────────────
class PipelineStage(str, Enum):
    APPLIED = "applied"
    ATS_PASSED = "ats_passed"
    ASSESSMENT_COMPLETED = "assessment_completed"
    UNDER_REVIEW = "under_review"
    INTERVIEW_SCHEDULED = "interview_scheduled"
    SHORTLISTED = "shortlisted"
    SELECTED = "selected"
    REJECTED = "rejected"


# ── Application Status ───────────────────────────────────
class ApplicationStatus(str, Enum):
    ACTIVE = "active"
    WITHDRAWN = "withdrawn"
    REJECTED = "rejected"
    SELECTED = "selected"


# ── Assessment Status ────────────────────────────────────
class AssessmentStatus(str, Enum):
    IN_PROGRESS = "in_progress"
    SUBMITTED = "submitted"
    EVALUATED = "evaluated"


# ── Question Types ───────────────────────────────────────
class QuestionType(str, Enum):
    MCQ = "mcq"
    SHORT_ANSWER = "short_answer"
    CODING = "coding"
    SCENARIO = "scenario"


# ── Difficulty ───────────────────────────────────────────
class Difficulty(str, Enum):
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"


# ── Role Category (for assessments) ─────────────────────
class RoleCategory(str, Enum):
    BACKEND = "backend"
    FRONTEND = "frontend"
    FULLSTACK = "fullstack"
    DATA_ANALYST = "data_analyst"
    ML_ENGINEER = "ml_engineer"
    DEVOPS = "devops"
    MOBILE = "mobile"
    QA = "qa"
    DESIGN = "design"
    OTHER = "other"


# ── Notification Types ───────────────────────────────────
class NotificationType(str, Enum):
    APPLICATION_RECEIVED = "application_received"
    ATS_COMPLETE = "ats_complete"
    ATS_PASSED = "ats_passed"
    ATS_FAILED = "ats_failed"
    ASSESSMENT_INVITATION = "assessment_invitation"
    ASSESSMENT_COMPLETED = "assessment_completed"
    INTERVIEW_SCHEDULED = "interview_scheduled"
    SHORTLISTED = "shortlisted"
    SELECTED = "selected"
    REJECTED = "rejected"
    NEW_MESSAGE = "new_message"
    GENERAL = "general"


# ── Notification Channels ────────────────────────────────
class NotificationChannel(str, Enum):
    IN_APP = "in_app"
    EMAIL = "email"
    SMS = "sms"


# ── Interview Types ──────────────────────────────────────
class InterviewType(str, Enum):
    PHONE = "phone"
    VIDEO = "video"
    IN_PERSON = "in_person"


# ── Interview Status ─────────────────────────────────────
class InterviewStatus(str, Enum):
    SCHEDULED = "scheduled"
    COMPLETED = "completed"
    CANCELLED = "cancelled"
    RESCHEDULED = "rescheduled"


# ── Skill Importance ─────────────────────────────────────
class SkillImportance(str, Enum):
    CRITICAL = "critical"
    IMPORTANT = "important"
    NICE_TO_HAVE = "nice_to_have"


# ── File Constants ───────────────────────────────────────
ALLOWED_RESUME_EXTENSIONS = {".pdf", ".docx", ".txt"}
MAX_RESUME_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB
ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB

# ── ATS Thresholds ───────────────────────────────────────
ATS_PASS_THRESHOLD = 60.0  # Minimum ATS score to auto-pass

# ── Match Tiers ──────────────────────────────────────────
MATCH_TIERS = {
    "excellent": (90, 100),
    "strong": (75, 89),
    "good": (60, 74),
    "partial": (40, 59),
    "low": (0, 39),
}
