"""AI module for resume parsing and Gemini integrations."""

from app.ai.gemini_client import gemini_client
from app.ai.parsers.pdf_parser import parse_pdf
from app.ai.parsers.docx_parser import parse_docx
from app.ai.parsers.text_parser import parse_text
