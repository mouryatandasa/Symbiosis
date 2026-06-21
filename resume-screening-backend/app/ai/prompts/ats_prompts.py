"""Prompts for resume parsing and ATS scoring."""

RESUME_PARSE_PROMPT = """
You are an expert resume parsing engine.
Analyze the following resume text and extract structured information.
Do not infer or hallucinate. Only extract what is present in the text or make highly reasonable derivations (e.g., total experience years).
Return a JSON object with this exact structure:

{
  "name": "Candidate's full name, or null if not found",
  "email": "Email address, or null if not found",
  "phone": "Phone number, or null if not found",
  "skills": ["extracted skill 1", "extracted skill 2", ...],
  "education": [
    {
      "institution": "School/University name",
      "degree": "Degree name (e.g., Bachelor of Science)",
      "field": "Field of study (e.g., Computer Science)",
      "year": "Graduation year or date range"
    }
  ],
  "experience": [
    {
      "company": "Company/Organization name",
      "title": "Job title",
      "duration": "Employment duration (e.g., June 2021 - Present)",
      "description": "Short summary or bullet points of experience"
    }
  ],
  "certifications": ["Certification name 1", "Certification name 2", ...],
  "projects": [
    {
      "name": "Project name",
      "description": "Short description of project",
      "technologies": ["technology 1", "technology 2", ...]
    }
  ],
  "total_experience_years": 0.0
}

If no clear resume fields are found, return empty lists or null values.

Resume text:
{resume_text}
"""


ATS_SCORING_PROMPT = """
You are an expert ATS (Applicant Tracking System) analyzer.
Evaluate the following resume data against the job description (if provided). If no job description is provided, score it generally against industry standard expectations for the candidate's target field based on their profile.

Evaluate the resume on a 0-100 scale across these 5 categories:
1. skills_match: Relevance of technical/soft skills to the target role
2. experience_match: Depth, duration, and quality of work history
3. education_match: Relevance and quality of academic background
4. formatting: Readability, structure, and professional look of the content
5. keywords: Density and usage of important industry/role keywords

Return a JSON object with this exact structure:

{
  "overall_score": 75.5,
  "category_scores": {
    "skills_match": 80.0,
    "experience_match": 70.0,
    "education_match": 85.0,
    "formatting": 90.0,
    "keywords": 60.0
  },
  "strengths": ["list 3 to 5 key strengths found in the resume"],
  "weaknesses": ["list 3 to 5 weaknesses or areas where the resume is lacking"],
  "missing_keywords": ["list key industry terms or keywords missing from the resume"],
  "missing_skills": ["list critical skills required for the field/role that are missing"],
  "recommendations": ["list 3 to 5 actionable improvements to raise the ATS score"],
  "keyword_density": {
    "keyword1": 5,
    "keyword2": 3
  },
  "ai_summary": "A 2-3 sentence professional summary of the candidate's suitability."
}

Resume Data:
{resume_data}

Job Description:
{job_description}
"""
