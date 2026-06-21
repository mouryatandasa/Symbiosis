"""DOCX document parser using python-docx."""

import io
import docx


def parse_docx(content: bytes) -> str:
    """Extract text from DOCX file content bytes."""
    try:
        docx_file = io.BytesIO(content)
        doc = docx.Document(docx_file)
        full_text = []
        for para in doc.paragraphs:
            full_text.append(para.text)
        
        # Also extract text from tables
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    full_text.append(cell.text)
                    
        return "\n".join(full_text).strip()
    except Exception as e:
        raise ValueError(f"Failed to parse DOCX: {str(e)}")
