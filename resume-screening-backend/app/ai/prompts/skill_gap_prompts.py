"""Prompts for skill gap analysis and roadmap generation."""

SKILL_GAP_PROMPT = """
You are an expert talent developer and career advisor.
Analyze the candidate's current skills against the target job requirements. Integrate their assessment results (if provided) to identify areas where their proficiency is weak.

Generate a comprehensive skill gap report including:
1. missing_skills: Skills required by the job but missing from their profile, with importance and gap level.
2. weak_areas: Core areas where they have a gap or performed poorly in assessments.
3. learning_recommendations: Specific, high-quality, actionable learning resources (courses, books, projects, certifications) for missing/weak skills.
4. improvement_roadmap: A phased (e.g., Phase 1, Phase 2), step-by-step roadmap with milestones and durations to bridge the gaps.

Return a JSON object with this exact structure:

{
  "missing_skills": [
    {
      "skill": "Skill name",
      "importance": "critical" | "important" | "nice_to_have",
      "proficiency_gap": "beginner" | "intermediate" | "advanced"
    }
  ],
  "weak_areas": [
    {
      "area": "Topic/Area name",
      "current_level": "e.g., Beginner",
      "target_level": "e.g., Advanced",
      "score": 45.0
    }
  ],
  "learning_recommendations": [
    {
      "skill": "Target skill name",
      "resource_type": "course" | "book" | "project" | "certification",
      "resource_name": "Recommended resource title or project concept",
      "estimated_time": "Estimated study time (e.g., 4 weeks)",
      "priority": "high" | "medium" | "low"
    }
  ],
  "improvement_roadmap": [
    {
      "phase": 1,
      "title": "Phase title",
      "duration": "e.g., Month 1",
      "skills_to_learn": ["skill A", "skill B"],
      "milestones": ["Completed resource X", "Built project Y"]
    }
  ],
  "overall_readiness_score": 65.5
}

Current Skills: {current_skills}
Required Job Skills: {required_skills}
Preferred Job Skills: {preferred_skills}
Assessment Results (if any): {assessment_results}
"""
