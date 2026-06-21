"""AI Service for parsing resumes and skill gap analysis."""

import json
import io
import urllib.request
import PyPDF2
import structlog
import google.generativeai as genai
from typing import Dict, Any, Optional

from app.config import settings
from app.models.resume import ParsedResumeData

logger = structlog.get_logger()


class AIService:
    """Service to interact with Gemini AI."""

    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model_name = settings.GEMINI_MODEL or "gemini-1.5-flash"
        
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.model = genai.GenerativeModel(self.model_name)
            logger.info("Gemini AI configured successfully", model=self.model_name)
        else:
            self.model = None
            logger.warning("Gemini API key missing. AI parsing will fail.")

    def _extract_text_from_pdf_url(self, url: str) -> str:
        """Download PDF from URL and extract raw text."""
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req) as response:
                pdf_bytes = response.read()
                
            pdf_file = io.BytesIO(pdf_bytes)
            reader = PyPDF2.PdfReader(pdf_file)
            
            text = []
            for page in reader.pages:
                text.append(page.extract_text() or "")
                
            return "\n".join(text)
        except Exception as e:
            logger.error("Failed to extract text from PDF URL", url=url, error=str(e))
            raise ValueError(f"Failed to read PDF: {str(e)}")

    async def parse_resume(self, file_url: str) -> tuple[Optional[str], Optional[Dict[str, Any]]]:
        """Download resume, extract text, and parse with Gemini.
        Returns (raw_text, parsed_data_dict)
        """
        if not self.model:
            raise RuntimeError("Gemini AI is not configured")

        raw_text = self._extract_text_from_pdf_url(file_url)
        
        if not raw_text.strip():
            logger.warning("Extracted text is empty", url=file_url)
            return raw_text, None

        prompt = f"""
You are an expert ATS (Applicant Tracking System) parser.
Please parse the following resume text and extract the information into a strict JSON format.
Ensure all JSON keys match exactly. Do not include markdown formatting or code blocks outside the JSON itself, just return pure JSON.

The expected JSON schema is:
{{
  "name": "Full Name",
  "email": "Email address",
  "phone": "Phone number",
  "skills": ["Skill 1", "Skill 2"],
  "education": [
    {{ "institution": "Name", "degree": "Degree", "field": "Field of study", "year": "Graduation Year" }}
  ],
  "experience": [
    {{ "company": "Company Name", "title": "Job Title", "duration": "Duration (e.g., Jan 2020 - Present)", "description": "Job Description" }}
  ],
  "certifications": ["Cert 1", "Cert 2"],
  "projects": [
    {{ "name": "Project Name", "description": "Project Description", "technologies": ["Tech 1", "Tech 2"] }}
  ],
  "total_experience_years": 0.0 // A float estimating the total years of professional experience
}}

Resume Text:
---
{raw_text}
---
"""

        try:
            response = self.model.generate_content(prompt)
            # Clean up the response if it has markdown formatting
            text_response = response.text.strip()
            if text_response.startswith("```json"):
                text_response = text_response[7:]
            if text_response.startswith("```"):
                text_response = text_response[3:]
            if text_response.endswith("```"):
                text_response = text_response[:-3]
                
            parsed_dict = json.loads(text_response.strip())
            
            # Validate with Pydantic model to strip out extra fields and ensure types
            validated_data = ParsedResumeData(**parsed_dict)
            
            return raw_text, validated_data.model_dump()
            
        except json.JSONDecodeError as e:
            logger.error("Failed to parse Gemini response as JSON", error=str(e), response=response.text)
            return raw_text, None
        except Exception as e:
            logger.error("AI parsing failed", error=str(e))
            return raw_text, None


# Singleton instance
ai_service = AIService()
