"""XSS detection and prevention toolkit."""
import re, html

XSS_PATTERNS = [
    # Script tags
    r'<script[^>]*>.*?</script>',
    r'<script[^>]*src=',
    r'javascript:',
    # Event handlers
    r'on\w+\s*=\s*["\'][^"\']*["\']',
    r'onerror\s*=',
    r'onload\s*=',
    r'onclick\s*=',
    r'onmouseover\s*=',
    # Dangerous tags
    r'<iframe',
    r'<object',
    r'<embed',
    r'<link',
    r'<meta',
    # Encoding bypasses
    r'&#x?[0-9a-f]+;',  # HTML entities
    r'%3Cscript',       # URL encoded
    r'\x3c',           # JS escaped
    r'\u003c',         # Unicode escaped
    r'eval\s*\(',
    r'Function\s*\(',
    r'setTimeout\s*\(',
    r'setInterval\s*\(',
    r'document\.write',
    r'\.innerHTML\s*=',
    r'\.outerHTML\s*=',
    r'\.insertAdjacentHTML',
    r'location\.href\s*=',
    r'document\.cookie',
]

def detect_xss_payload(payload: str) -> list[dict]:
    """Detect XSS patterns in a payload."""
    findings = []
    for pattern in XSS_PATTERNS:
        if re.search(pattern, payload, re.IGNORECASE):
            findings.append({
                "pattern": pattern,
                "payload": payload[:100],
                "type": "xss",
            })
    return findings

def sanitize_html(text: str, allowed_tags: list[str] = None) -> str:
    """Basic HTML sanitization — remove dangerous tags/attrs."""
    if allowed_tags is None:
        allowed_tags = ['b', 'i', 'em', 'strong', 'p', 'br', 'ul', 'ol', 'li']

    # Remove script tags and content
    text = re.sub(r'<script[^>]*>.*?</script>', '', text, flags=re.DOTALL | re.IGNORECASE)
    # Remove event handlers
    text = re.sub(r'\s+on\w+\s*=\s*["\'][^"\']*["\']', '', text, flags=re.IGNORECASE)
    text = re.sub(r'\s+on\w+\s*=\s*[^\s>]+', '', text, flags=re.IGNORECASE)
    # Remove javascript: URLs
    text = re.sub(r'javascript:', '', text, flags=re.IGNORECASE)
    # Remove dangerous tags
    for tag in ['iframe', 'object', 'embed', 'form', 'input', 'button', 'meta', 'link']:
        text = re.sub(rf'<{tag}[^>]*>.*?</{tag}>', '', text, flags=re.DOTALL | re.IGNORECASE)
        text = re.sub(rf'<{tag}[^>]*/?>', '', text, flags=re.IGNORECASE)
    return text

def encode_for_html(text: str) -> str:
    """Encode text for safe HTML output."""
    return html.escape(text, quote=True)

def encode_for_js(text: str) -> str:
    """Encode text for safe JavaScript string."""
    text = text.replace("\\", "\\\\")
    text = text.replace("'", "\\'")
    text = text.replace('"', '\\"')
    text = text.replace("\n", "\\n")
    text = text.replace("\r", "\\r")
    text = text.replace("</", "<\\/")
    return text

def encode_for_url(text: str) -> str:
    """Encode text for URL context."""
    from urllib.parse import quote
    return quote(text, safe='')

def safe_dom_insert(element_id: str, content: str) -> str:
    """Generate safe DOM insertion code."""
    return f"""
    document.getElementById('{element_id}').textContent = {json.dumps(content)};
    """

def csp_policy_directives() -> dict:
    """CSP directives to prevent XSS."""
    return {
        "default-src": "'self'",
        "script-src": "'self' 'nonce-RANDOM'",  # nonce-based
        "style-src": "'self' 'unsafe-inline'",   # or nonce
        "img-src": "'self' data: https:",
        "connect-src": "'self'",
        "font-src": "'self'",
        "object-src": "'none'",
        "base-uri": "'self'",
        "form-action": "'self'",
        "frame-ancestors": "'none'",
        "upgrade-insecure-requests": "",
    }

def build_csp_header(nonce: str = None) -> str:
    """Build CSP header string."""
    directives = csp_policy_directives()
    if nonce:
        directives["script-src"] = f"'self' 'nonce-{nonce}'"
    parts = []
    for directive, value in directives.items():
        if value:
            parts.append(f"{directive} {value}")
        else:
            parts.append(directive)
    return "; ".join(parts)

import json
