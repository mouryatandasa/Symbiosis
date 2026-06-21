"""PDF document parser using PyPDF2."""

import io
from PyPDF2 import PdfReader


def parse_pdf(content: bytes) -> str:
    """Extract text from PDF file content bytes."""
    text = ""
    try:
        pdf_file = io.BytesIO(content)
        reader = PdfReader(pdf_file)
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
        return text.strip()
    except Exception as e:
        raise ValueError(f"Failed to parse PDF: {str(e)}")
