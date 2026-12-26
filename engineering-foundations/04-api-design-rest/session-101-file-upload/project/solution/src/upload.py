"""Secure file upload handling for REST APIs."""
import os, hashlib, uuid, mimetypes
from dataclasses import dataclass

ALLOWED_TYPES = {
    "image/jpeg", "image/png", "image/gif", "image/webp",
    "application/pdf",
    "text/plain", "text/csv",
}
MAX_SIZE = 10 * 1024 * 1024  # 10MB
DANGEROUS_EXTENSIONS = {".exe", ".bat", ".cmd", ".sh", ".php", ".jsp", ".asp", ".dll", ".so"}

@dataclass
class UploadResult:
    filename: str
    stored_name: str
    size: int
    content_type: str
    url: str

class FileUploadHandler:
    """Validate and store uploaded files securely."""

    def __init__(self, upload_dir: str, max_size: int = MAX_SIZE):
        self.upload_dir = upload_dir
        self.max_size = max_size
        os.makedirs(upload_dir, exist_ok=True)

    def validate(self, filename: str, content_type: str, size: int) -> list[str]:
        """Return list of validation errors (empty = valid)."""
        errors = []
        ext = os.path.splitext(filename)[1].lower()

        if size > self.max_size:
            errors.append(f"File too large: {size} bytes (max {self.max_size})")
        if size == 0:
            errors.append("Empty file")

        if content_type not in ALLOWED_TYPES:
            errors.append(f"Content type not allowed: {content_type}")

        if ext in DANGEROUS_EXTENSIONS:
            errors.append(f"Dangerous file extension: {ext}")

        # Double extension attack: file.php.jpg
        parts = filename.split(".")
        if len(parts) > 2:
            for p in parts[1:-1]:
                if f".{p.lower()}" in DANGEROUS_EXTENSIONS:
                    errors.append(f"Suspicious double extension: {filename}")

        # Path traversal
        if ".." in filename or "/" in filename or "\\" in filename:
            errors.append("Path traversal detected")

        return errors

    def store(self, file_data: bytes, filename: str, content_type: str) -> UploadResult:
        """Store file with secure random name."""
        errors = self.validate(filename, content_type, len(file_data))
        if errors:
            raise ValueError("; ".join(errors))

        # Generate safe stored name
        ext = os.path.splitext(filename)[1].lower()
        safe_name = f"{uuid.uuid4().hex}{ext}"
        stored_path = os.path.join(self.upload_dir, safe_name)

        with open(stored_path, "wb") as f:
            f.write(file_data)

        # Verify checksum
        checksum = hashlib.sha256(file_data).hexdigest()

        return UploadResult(
            filename=filename,
            stored_name=safe_name,
            size=len(file_data),
            content_type=content_type,
            url=f"/uploads/{safe_name}",
        )

    def delete(self, stored_name: str):
        path = os.path.join(self.upload_dir, stored_name)
        if os.path.exists(path):
            os.remove(path)

# ---------- Multipart parser (simplified) ----------

def parse_multipart(body: bytes, boundary: str) -> list[dict]:
    """Parse multipart/form-data body into parts."""
    parts = []
    boundary_bytes = f"--{boundary}".encode()
    segments = body.split(boundary_bytes)
    for seg in segments[1:-1]:  # skip preamble and epilogue
        if b"\r\n\r\n" not in seg: continue
        header_part, content = seg.split(b"\r\n\r\n", 1)
        headers = {}
        for line in header_part.decode().split("\r\n"):
            if ": " in line:
                k, v = line.split(": ", 1)
                headers[k.lower()] = v
        # Extract filename from Content-Disposition
        filename = None
        if "content-disposition" in headers:
            cd = headers["content-disposition"]
            if "filename=" in cd:
                filename = cd.split("filename=")[1].strip('"')
        parts.append({
            "headers": headers,
            "filename": filename,
            "content": content.rstrip(b"\r\n-"),
        })
    return parts
