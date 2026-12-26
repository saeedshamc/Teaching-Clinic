"""Injection detection and prevention toolkit."""
import re

def detect_sql_injection_patterns(code: str) -> list[dict]:
    """Detect SQL injection patterns in code."""
    findings = []
    patterns = [
        (r'f["\']SELECT.*\{', "f-string SQL query"),
        (r'["\']SELECT.*\'\s*\+\s*\w+', "string concatenation in SQL"),
        (r'execute\(.*%\s*\w+', "printf-style SQL formatting"),
        (r'execute\(.*\.format\(', "str.format() in SQL"),
        (r'raw\(.*SELECT', "raw SQL query"),
    ]
    for i, line in enumerate(code.splitlines(), 1):
        for pattern, desc in patterns:
            if re.search(pattern, line, re.IGNORECASE):
                findings.append({"line": i, "type": "SQLi", "desc": desc, "code": line.strip()})
    return findings

def detect_command_injection_patterns(code: str) -> list[dict]:
    """Detect command injection patterns."""
    findings = []
    patterns = [
        (r'os\.system\(.*\+', "os.system with concatenation"),
        (r'subprocess.*shell=True', "subprocess with shell=True"),
        (r'eval\(.*request', "eval on request data"),
        (r'exec\(.*request', "exec on request data"),
        (r'__import__\(', "dynamic import"),
    ]
    for i, line in enumerate(code.splitlines(), 1):
        for pattern, desc in patterns:
            if re.search(pattern, line):
                findings.append({"line": i, "type": "CmdInjection", "desc": desc, "code": line.strip()})
    return findings

def detect_nosql_injection_patterns(code: str) -> list[dict]:
    """Detect NoSQL injection patterns."""
    findings = []
    patterns = [
        (r'\$where', "MongoDB $where operator"),
        (r'\$regex.*request', "regex from user input"),
        (r'find\(.*request\.', "find with user input"),
        (r'\$gt.*request', "comparison operator injection"),
    ]
    for i, line in enumerate(code.splitlines(), 1):
        for pattern, desc in patterns:
            if re.search(pattern, line, re.IGNORECASE):
                findings.append({"line": i, "type": "NoSQLi", "desc": desc, "code": line.strip()})
    return findings

def sanitize_input(value: str, max_length: int = 1000) -> str:
    """Basic input sanitization — NOT a substitute for parameterized queries."""
    if not isinstance(value, str):
        return ""
    # Remove null bytes and control chars
    value = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]', '', value)
    # Trim whitespace
    value = value.strip()
    # Length limit
    return value[:max_length]

def validate_identifier(name: str) -> bool:
    """Validate identifier (table/column name) — whitelist approach."""
    return bool(re.match(r'^[a-zA-Z_][a-zA-Z0-9_]*$', name))

def safe_like_pattern(user_input: str) -> str:
    """Escape LIKE wildcards in user input."""
    return user_input.replace('%', '\%').replace('_', '\_')
