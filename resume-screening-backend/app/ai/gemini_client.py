"""Google Gemini AI client wrapper."""

import json
import google.generativeai as genai
import structlog
from app.config import settings

logger = structlog.get_logger()


class GeminiClient:
    """Wrapper class for Google Gemini Generative AI API."""

    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model_name = settings.GEMINI_MODEL
        self._initialized = False

        if self.api_key:
            genai.configure(api_key=self.api_key)
            self._initialized = True
            logger.info("Gemini AI Client configured successfully", model=self.model_name)
        else:
            logger.warning("Gemini API Key is not set. AI operations will fail.")

    def _get_model(self, system_instruction: str | None = None) -> genai.GenerativeModel:
        """Helper to instantiate the model with optional system instructions."""
        if not self._initialized:
            raise RuntimeError("Gemini Client is not configured. GEMINI_API_KEY is missing.")
        
        return genai.GenerativeModel(
            model_name=self.model_name,
            system_instruction=system_instruction
        )

    async def generate_text(self, prompt: str, system_instruction: str | None = None) -> str:
        """Generate plain text from Gemini model."""
        try:
            model = self._get_model(system_instruction)
            # Since google-generativeai is synchronous, we run it in a thread pool if needed,
            # or just call it directly for now (FastAPI runs async endpoints correctly).
            # To be truly async-friendly, we can use genai in a non-blocking way.
            # Using synchronous calls is standard in Celery workers which run in separate threads.
            response = model.generate_content(prompt)
            return response.text
        except Exception as e:
            logger.error("Failed to generate text from Gemini", error=str(e))
            raise RuntimeError(f"Gemini API error: {str(e)}")

    async def generate_json(self, prompt: str, system_instruction: str | None = None) -> dict:
        """Generate structured JSON data from Gemini model."""
        try:
            model = self._get_model(system_instruction)
            generation_config = genai.types.GenerationConfig(
                response_mime_type="application/json"
            )
            response = model.generate_content(
                prompt,
                generation_config=generation_config
            )
            
            text = response.text.strip()
            # Safety check: extract json if wrapped in markdown code blocks
            if text.startswith("```json"):
                text = text[7:]
            if text.endswith("```"):
                text = text[:-3]
            text = text.strip()

            return json.loads(text)
        except Exception as e:
            logger.error("Failed to generate JSON from Gemini", error=str(e), response=locals().get("response"))
            raise RuntimeError(f"Gemini API error: {str(e)}")


# Singleton instance
gemini_client = GeminiClient()
