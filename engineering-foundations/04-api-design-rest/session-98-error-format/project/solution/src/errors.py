"""RFC 9457 Problem Details error format for REST APIs."""
from dataclasses import dataclass, field, asdict
from typing import Any
import uuid

@dataclass
class ProblemDetail:
    """RFC 9457 problem+json structure."""
    type: str = "about:blank"
    title: str = ""
    status: int = 500
    detail: str = ""
    instance: str = ""
    # extension members
    errors: list | None = None
    request_id: str | None = None

    def to_dict(self):
        d = {"type": self.type, "title": self.title, "status": self.status,
             "detail": self.detail}
        if self.instance: d["instance"] = self.instance
        if self.errors: d["errors"] = self.errors
        if self.request_id: d["request_id"] = self.request_id
        return d

    def to_response(self):
        return self.to_dict(), self.status, {"Content-Type": "application/problem+json"}

# ---------- Error types ----------

class APIError(Exception):
    def __init__(self, status, title, detail="", type_uri=None, errors=None):
        self.status = status
        self.title = title
        self.detail = detail
        self.type_uri = type_uri or f"https://api.example.com/problems/{status}"
        self.errors = errors
        super().__init__(detail or title)

# Standard problem types
class BadRequest(APIError):
    def __init__(self, detail="", errors=None):
        super().__init__(400, "Bad Request", detail,
                         "https://api.example.com/problems/bad-request", errors)

class Unauthorized(APIError):
    def __init__(self, detail="Authentication required"):
        super().__init__(401, "Unauthorized", detail,
                         "https://api.example.com/problems/unauthorized")

class Forbidden(APIError):
    def __init__(self, detail="You don't have permission"):
        super().__init__(403, "Forbidden", detail,
                         "https://api.example.com/problems/forbidden")

class NotFound(APIError):
    def __init__(self, detail="Resource not found"):
        super().__init__(404, "Not Found", detail,
                         "https://api.example.com/problems/not-found")

class Conflict(APIError):
    def __init__(self, detail="Resource conflict"):
        super().__init__(409, "Conflict", detail,
                         "https://api.example.com/problems/conflict")

class ValidationError(APIError):
    def __init__(self, field_errors):
        # field_errors: [{"field": "name", "message": "required"}]
        super().__init__(422, "Validation Failed",
                         "One or more fields are invalid",
                         "https://api.example.com/problems/validation",
                         errors=field_errors)

class RateLimitError(APIError):
    def __init__(self, retry_after):
        super().__init__(429, "Too Many Requests",
                         f"Rate limit exceeded. Retry after {retry_after}s",
                         "https://api.example.com/problems/rate-limit")
        self.retry_after = retry_after

class InternalError(APIError):
    def __init__(self):
        super().__init__(500, "Internal Server Error",
                         "An unexpected error occurred",
                         "https://api.example.com/problems/internal")

# ---------- Error handler ----------

def handle_error(exc, request_id=None):
    """Convert APIError to ProblemDetail response."""
    if isinstance(exc, APIError):
        pd = ProblemDetail(
            type=exc.type_uri, title=exc.title, status=exc.status,
            detail=exc.detail, errors=exc.errors, request_id=request_id,
        )
        return pd.to_response()
    # Unexpected error — don't leak internals
    pd = ProblemDetail(
        type="https://api.example.com/problems/internal",
        title="Internal Server Error", status=500,
        detail="An unexpected error occurred", request_id=request_id,
    )
    return pd.to_response()
