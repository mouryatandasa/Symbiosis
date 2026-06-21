"""Plain text parser."""

def parse_text(content: bytes) -> str:
    """Parse plain text content from bytes."""
    try:
        return content.decode("utf-8")
    except UnicodeDecodeError:
        # Fallback to latin-1 if utf-8 fails
        return content.decode("latin-1")
