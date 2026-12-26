"""Input validation & output encoding lab."""
import re, html, json
from urllib.parse import quote, unquote
from dataclasses import dataclass

# ---------- Input Validation ----------

class Validator:
    """Input validation utilities."""

    @staticmethod
    def is_email(email: str) -> bool:
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return bool(re.match(pattern, email))

    @staticmethod
    def is_phone(phone: str) -> bool:
        # Accept various formats: +1234567890, 123-456-7890, etc.
        cleaned = re.sub(r'[\s\-\(\)\+]', '', phone)
        return cleaned.isdigit() and 7 <= len(cleaned) <= 15

    @staticmethod
    def is_uuid(uuid_str: str) -> bool:
        pattern = r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
        return bool(re.match(pattern, uuid_str, re.IGNORECASE))

    @staticmethod
    def is_safe_string(s: str, max_length: int = 1000, allow_html: bool = False) -> bool:
        """Check if string is safe (no dangerous chars)."""
        if len(s) > max_length:
            return False
        if not allow_html:
            # Block script tags, event handlers, javascript:
            dangerous = ['<script', 'javascript:', 'onerror=', 'onload=', 'onclick=']
            if any(d in s.lower() for d in dangerous):
                return False
        return True

    @staticmethod
    def sanitize_string(s: str, max_length: int = 1000) -> str:
        """Sanitize string input."""
        # Remove null bytes and control chars
        s = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]', '', s)
        # Trim and limit length
        s = s.strip()[:max_length]
        return s

    @staticmethod
    def validate_int(value: str, min_val: int = None, max_val: int = None) -> int | None:
        """Validate and parse integer."""
        try:
            val = int(value)
            if min_val is not None and val < min_val:
                return None
            if max_val is not None and val > max_val:
                return None
            return val
        except (ValueError, TypeError):
            return None

    @staticmethod
    def validate_float(value: str, min_val: float = None, max_val: float = None) -> float | None:
        """Validate and parse float."""
        try:
            val = float(value)
            if min_val is not None and val < min_val:
                return None
            if max_val is not None and val > max_val:
                return None
            return val
        except (ValueError, TypeError):
            return None

    @staticmethod
    def validate_date(date_str: str) -> bool:
        """Validate date format YYYY-MM-DD."""
        pattern = r'^\d{4}-\d{2}-\d{2}$'
        if not re.match(pattern, date_str):
            return False
        try:
            import datetime
            datetime.datetime.strptime(date_str, '%Y-%m-%d')
            return True
        except ValueError:
            return False

    @staticmethod
    def validate_url(url: str) -> bool:
        """Basic URL validation."""
        pattern = r'^https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(/.*)?$'
        return bool(re.match(pattern, url))

# ---------- Output Encoding ----------

class Encoder:
    """Output encoding for different contexts."""

    @staticmethod
    def html_encode(text: str) -> str:
        """HTML entity encoding — prevents XSS."""
        return html.escape(text, quote=True)

    @staticmethod
    def html_decode(text: str) -> str:
        """HTML entity decoding."""
        return html.unescape(text)

    @staticmethod
    def js_encode(text: str) -> str:
        """JavaScript string encoding — prevents JS injection."""
        # Escape for safe use in JS strings
        text = text.replace("\\", "\\\\")
        text = text.replace("'", "\\'")
        text = text.replace('"', '\\"')
        text = text.replace("\n", "\\n")
        text = text.replace("\r", "\\r")
        text = text.replace("</", "<\\/")  # prevent script tag breakout
        return text

    @staticmethod
    def url_encode(text: str) -> str:
        """URL encoding — for query parameters."""
        return quote(text, safe='')

    @staticmethod
    def url_decode(text: str) -> str:
        """URL decoding."""
        return unquote(text)

    @staticmethod
    def sql_encode(text: str) -> str:
        """SQL string escaping — USE PARAMETERIZED QUERIES INSTEAD."""
        # This is a fallback — parameterized queries are always better
        return text.replace("'", "''").replace("\\", "\\\\")

    @staticmethod
    def css_encode(text: str) -> str:
        """CSS encoding — prevents CSS injection."""
        # Remove dangerous CSS constructs
        dangerous = ['expression(', 'javascript:', 'vbscript:', 'behavior:', '@import']
        result = text
        for d in dangerous:
            result = result.replace(d, '')
        return result

    @staticmethod
    def json_encode(data) -> str:
        """JSON encoding — safe for API responses."""
        return json.dumps(data)

# ---------- Context-aware validation ----------

class ContextValidator:
    """Validate input based on context."""

    @staticmethod
    def validate_for_context(value: str, context: str) -> tuple[bool, str]:
        """Validate input for specific context (html, js, url, sql)."""
        if context == "html":
            safe = Validator.is_safe_string(value, allow_html=False)
            return safe, "HTML context: no script tags or event handlers"
        elif context == "js":
            # Check for script breakout attempts
            dangerous = ['</script', 'javascript:', 'onerror=', 'onload=']
            safe = not any(d in value.lower() for d in dangerous)
            return safe, "JS context: no script breakouts"
        elif context == "url":
            safe = Validator.validate_url(value)
            return safe, "URL context: must be valid http/https URL"
        elif context == "sql":
            # Even with encoding, prefer parameterized queries
            safe = not any(c in value for c in ["'", '"', ';', '--', '/*', '*/'])
            return safe, "SQL context: dangerous characters found (use parameterized queries)"
        return True, "Unknown context"

def detect_encoding_issues(code: str) -> list[dict]:
    """Detect missing output encoding in code."""
    issues = []
    # Look for innerHTML usage
    if 'innerHTML' in code and 'textContent' not in code:
        issues.append({"type": "XSS", "desc": "innerHTML usage without sanitization", "fix": "Use textContent or sanitize"})
    # Look for f-string HTML
    if 'f"<' in code or "f'<" in code:
        issues.append({"type": "XSS", "desc": "HTML in f-string without encoding", "fix": "Encode user input before inserting"})
    # Look for unencoded URL params
    if '?' in code and '%' not in code and 'url_encode' not in code:
        issues.append({"type": "URL", "desc": "URL params without encoding", "fix": "Use url_encode for query params"})
    return issues
