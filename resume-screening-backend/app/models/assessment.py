"""Assessment and AssessmentResult models."""

from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field
from app.utils.constants import AssessmentStatus, QuestionType, Difficulty, RoleCategory


class Question(BaseModel):
    id: str
    question: str
    question_type: QuestionType
    options: Optional[List[str]] = None
    correct_answer: Optional[str] = None
    max_score: int = 10
    difficulty: Difficulty = Difficulty.MEDIUM
    skill_tested: str


class AssessmentDB(BaseModel):
    """Assessment document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    job_id: str
    title: str
    role_category: RoleCategory
    questions: List[Question] = Field(default_factory=list)
    total_questions: int = 0
    total_score: int = 0
    time_limit_minutes: int = 30
    is_ai_generated: bool = True
    created_by: str  # recruiter_id
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True


class CandidateAnswer(BaseModel):
    question_id: str
    answer: str
    score: Optional[float] = None
    ai_feedback: Optional[str] = None


class AssessmentScores(BaseModel):
    technical: float = 0.0
    communication: float = 0.0
    confidence: float = 0.0
    problem_solving: float = 0.0
    overall: float = 0.0


class AssessmentResultDB(BaseModel):
    """AssessmentResult document schema in MongoDB."""
    id: Optional[str] = Field(None, alias="_id")
    assessment_id: str
    application_id: str
    candidate_id: str
    answers: List[CandidateAnswer] = Field(default_factory=list)
    scores: AssessmentScores = Field(default_factory=AssessmentScores)
    total_score: float = 0.0
    percentage: float = 0.0
    time_taken_minutes: Optional[int] = None
    ai_evaluation: Optional[str] = None
    status: AssessmentStatus = AssessmentStatus.IN_PROGRESS
    started_at: datetime = Field(default_factory=datetime.utcnow)
    submitted_at: Optional[datetime] = None
    evaluated_at: Optional[datetime] = None

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
