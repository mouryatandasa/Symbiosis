"""Prompts for ATS resume improvement suggestions."""

RESUME_IMPROVEMENT_PROMPT = """
You are an expert resume writer and career coach.
Your task is to analyze the candidate's resume data and optimize it to achieve a higher score against the provided job description (or general career field if no job description is provided).

Generate actionable improvement suggestions. For experience descriptions, rewrite weak bullet points using the STAR method (Situation, Task, Action, Result) with strong action verbs.
Return a JSON object with this exact structure:

{
  "missing_keywords": [
    {
      "keyword": "e.g., Kubernetes",
      "importance": "critical" | "important" | "nice_to_have",
      "context": "Context or explanation of where this keyword is useful"
    }
  ],
  "skill_suggestions": [
    {
      "skill": "Skill name",
      "reason": "Why the candidate should add/develop this skill"
    }
  ],
  "content_improvements": [
    {
      "section": "experience" | "summary" | "skills" | "projects",
      "original": "The original weak text or description",
      "improved": "The newly rewritten/optimized text using action verbs and STAR methodology",
      "reason": "Explanation of why this improvement helps"
    }
  ],
  "formatting_tips": [
    "List of 2-3 formatting or structural tips specific to this resume"
  ],
  "estimated_score_improvement": 15.0
}

Resume Data:
{resume_data}

Job Description:
{job_description}
"""
