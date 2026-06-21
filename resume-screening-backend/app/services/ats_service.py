"""ATS Scoring and Analysis service."""

import json
import structlog
import google.generativeai as genai
from typing import Dict, Any, Optional
from bson import ObjectId

from app.config import settings
from app.db.mongodb import db

logger = structlog.get_logger()


class ATSService:
    """Service to handle resume matching and scoring using Gemini AI."""

    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model_name = settings.GEMINI_MODEL or "gemini-1.5-flash"
        
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.model = genai.GenerativeModel(self.model_name)
        else:
            self.model = None

    async def score_resume_against_job(self, resume_id: str, job_id: str) -> Optional[Dict[str, Any]]:
        """Calculate ATS score for a resume against a specific job."""
        if not self.model:
            raise RuntimeError("Gemini AI is not configured")

        # 1. Fetch Resume
        resume_doc = await db.get_collection("resumes").find_one({"_id": ObjectId(resume_id)})
        if not resume_doc or not resume_doc.get("parsed_data"):
            raise ValueError("Resume not found or not parsed")

        # 2. Fetch Job
        job_doc = await db.get_collection("jobs").find_one({"_id": ObjectId(job_id)})
        if not job_doc:
            raise ValueError("Job not found")

        # 3. Construct Prompt
        resume_data = resume_doc["parsed_data"]
        job_title = job_doc.get("title", "")
        job_desc = job_doc.get("description", "")
        job_skills = job_doc.get("required_skills", [])

        prompt = f"""
You are an expert ATS (Applicant Tracking System).
Compare the candidate's parsed resume data against the job requirements.
Calculate an ATS match score from 0 to 100 based on skills, experience, and relevance.
Return the result STRICTLY as a JSON object with the following schema:
{{
  "score": 85,
  "matching_skills": ["Skill 1", "Skill 2"],
  "missing_skills": ["Skill 3", "Skill 4"],
  "recommendations": "Brief text on how the candidate can improve their resume for this job."
}}

Job Title: {job_title}
Job Description: {job_desc}
Required Skills: {', '.join(job_skills)}

Candidate Resume Data:
{json.dumps(resume_data, indent=2)}
"""

        try:
            response = self.model.generate_content(prompt)
            text_response = response.text.strip()
            if text_response.startswith("```json"):
                text_response = text_response[7:]
            if text_response.startswith("```"):
                text_response = text_response[3:]
            if text_response.endswith("```"):
                text_response = text_response[:-3]
                
            result = json.loads(text_response.strip())
            
            # Save the match result to the DB
            match_doc = {
                "resume_id": resume_id,
                "job_id": job_id,
                "user_id": resume_doc["user_id"],
                "score": result.get("score", 0),
                "matching_skills": result.get("matching_skills", []),
                "missing_skills": result.get("missing_skills", []),
                "recommendations": result.get("recommendations", ""),
            }
            
            await db.get_collection("ats_scores").update_one(
                {"resume_id": resume_id, "job_id": job_id},
                {"$set": match_doc},
                upsert=True
            )
            
            return match_doc
            
        except Exception as e:
            logger.error("ATS scoring failed", error=str(e))
            raise ValueError(f"Failed to score resume: {str(e)}")

    async def get_candidates_for_job(self, job_id: str) -> list:
        """Get all scored candidates for a job, sorted by score."""
        cursor = db.get_collection("ats_scores").find({"job_id": job_id}).sort("score", -1)
        
        results = []
        async for score_doc in cursor:
            # Fetch candidate info
            user_doc = await db.get_collection("users").find_one({"_id": ObjectId(score_doc["user_id"])})
            if user_doc:
                score_doc["candidate_name"] = user_doc.get("full_name", "Unknown")
                score_doc["candidate_email"] = user_doc.get("email", "")
                
            # Fetch resume URL
            resume_doc = await db.get_collection("resumes").find_one({"_id": ObjectId(score_doc["resume_id"])})
            if resume_doc:
                score_doc["resume_url"] = resume_doc.get("file_url", "")
                
            score_doc["id"] = str(score_doc["_id"])
            score_doc.pop("_id", None)
            results.append(score_doc)
            
        return results


# Singleton
ats_service = ATSService()
