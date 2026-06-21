"""Prompts for AI assessment question generation and evaluation."""

GENERATE_QUESTIONS_PROMPT = """
You are an expert technical interviewer.
Generate a set of {num_questions} questions for a candidate applying for the following job description. The questions should target the role category: {role_category}.
Mix the questions with different types:
- "mcq" (Multiple Choice Question)
- "short_answer" (Technical definition or concept check)
- "scenario" (Behavioral or system design problem-solving scenario)
- "coding" (Code implementation or debugging question)

For MCQ, provide a list of options and the correct_answer.
For others, provide a correct_answer / guideline detailing what a good response contains.
Return a JSON object containing a list of questions matching this structure:

{
  "questions": [
    {
      "id": "A unique UUID or string index (e.g. q1, q2)",
      "question": "The question text",
      "question_type": "mcq" | "short_answer" | "coding" | "scenario",
      "options": ["Option A", "Option B", "Option C", "Option D"] | null,
      "correct_answer": "The correct option or expected model answer/guideline",
      "max_score": 10,
      "difficulty": "easy" | "medium" | "hard",
      "skill_tested": "The specific skill or topic being assessed"
    }
  ]
}

Job Description:
{job_description}
"""


EVALUATE_ANSWERS_PROMPT = """
You are an expert interviewer scoring a candidate's completed assessment.
For each question, compare the candidate's answer with the correct answer/guideline. Score each answer between 0 and the max_score.
Also assess the candidate's answers across these four soft/hard metric dimensions (each from 0 to 100):
1. technical: Technical correctness and domain knowledge
2. communication: Structure, clarity, and conciseness
3. confidence: Decisiveness and lack of vague/filler language
4. problem_solving: Logical approach, handling of edge cases

Return a JSON object with this exact structure:

{
  "answers_evaluation": [
    {
      "question_id": "The ID of the question",
      "score": 8.0,
      "ai_feedback": "Detailed explanation of why this score was given, and what they could have improved."
    }
  ],
  "scores": {
    "technical": 85.0,
    "communication": 75.0,
    "confidence": 90.0,
    "problem_solving": 80.0,
    "overall": 82.5
  },
  "ai_evaluation": "A summary of the candidate's strengths, weaknesses, and overall readiness for the role."
}

Assessment Questions:
{questions}

Candidate Answers:
{answers}
"""
