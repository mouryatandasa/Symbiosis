"""Assessment schemas."""

from typing import List, Optional
from pydantic import BaseModel, Field
from app.utils.constants import AssessmentStatus, QuestionType, Difficulty, RoleCategory
from app.models.assessment import Question, CandidateAnswer, AssessmentScores


class AssessmentGenerateRequest(BaseModel):
    job_id: str
    role_category: RoleCategory


class AssessmentQuestionResponse(BaseModel):
    """Question schema returned to candidates taking the test (hides correct answers)."""
    id: str
    question: str
    question_type: QuestionType
    options: Optional[List[str]] = None
    max_score: int
    difficulty: Difficulty
    skill_tested: str


class AssessmentResponse(BaseModel):
    id: str
    job_id: str
    title: str
    role_category: RoleCategory
    questions: List[AssessmentQuestionResponse]
    total_questions: int
    total_score: int
    time_limit_minutes: int
    created_by: str
    created_at: str


class AnswerSubmit(BaseModel):
    question_id: str
    answer: str


class AssessmentSubmitRequest(BaseModel):
    answers: List[AnswerSubmit]


class AssessmentResultResponse(BaseModel):
    id: str
    assessment_id: str
    application_id: str
    candidate_id: str
    answers: List[CandidateAnswer]
    scores: AssessmentScores
    total_score: float
    percentage: float
    time_taken_minutes: Optional[int] = None
    ai_evaluation: Optional[str] = None
    status: AssessmentStatus
    started_at: str
    submitted_at: Optional[str] = None
    evaluated_at: Optional[str] = None
