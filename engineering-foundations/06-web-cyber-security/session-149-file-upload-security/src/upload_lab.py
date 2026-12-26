"""File upload security toolkit."""
import os, re, hashlib, mimetypes
from dataclasses import dataclass
from enum import Enum

class FileType(Enum):
    IMAGE = "image"
    DOCUMENT = "document"
    ARCHIVE = "archive"
    EXECUTABLE = "executable"
    SCRIPT = "script"
    UNKNOWN = "unknown"

@dataclass
class UploadPolicy:
    allowed_types: list[str]
    max_size_mb: int = 10
    allowed_extensions: list[str] = None
    scan_for_viruses: bool = True
    rename_files: bool = True
    store_outside_webroot: bool = True

class FileValidator:
    """Validate uploaded files."""

    # Dangerous extensions
    DANGEROUS_EXTENSIONS = {
        '.exe', '.bat', '.cmd', '.com', '.pif', '.scr', '.vbs',
        '.jar', '.app', '.deb', '.rpm', '.dmg', '.pkg', '.php', '.asp',
        '.aspx', '.jsp', '.cgi', '.pl', '.py', '.rb', '.sh', '.bash',
    }

    # Executable signatures (magic bytes)
    EXECUTABLE_SIGNATURES = {
        b'\x4d\x5a': 'PE executable (Windows)',
        b'\x7fELF': 'ELF executable (Linux)',
        b'\xfe\xed\xfa\xce': 'Mach-O executable (macOS)',
        b'\xca\xfe\xba\xbe': 'Java class / Mach-O fat',
        b'MZ': 'DOS/PE executable',
    }

    @staticmethod
    def get_file_type(filename: str, mime_type: str = "") -> FileType:
        """Determine file type from extension and MIME."""
        ext = os.path.splitext(filename)[1].lower()
        if ext in FileValidator.DANGEROUS_EXTENSIONS:
            return FileType.EXECUTABLE
        if ext in ['.js', '.ts', '.jsx', '.tsx']:
            return FileType.SCRIPT
        if ext in ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.bmp']:
            return FileType.IMAGE
        if ext in ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.txt']:
            return FileType.DOCUMENT
        if ext in ['.zip', '.rar', '.7z', '.tar', '.gz']:
            return FileType.ARCHIVE
        return FileType.UNKNOWN

    @staticmethod
    def check_extension(filename: str, allowed: list[str]) -> bool:
        """Check file extension against whitelist."""
        ext = os.path.splitext(filename)[1].lower()
        return ext in [e.lower() for e in allowed]

    @staticmethod
    def check_magic_bytes(content: bytes, expected_type: str) -> bool:
        """Verify file content matches expected type."""
        signatures = {
            'image/jpeg': [b'\xff\xd8\xff'],
            'image/png': [b'\x89\x50\x4e\x47'],
            'image/gif': [b'GIF87a', b'GIF89a'],
            'application/pdf': [b'%PDF'],
            'zip': [b'PK\x03\x04'],
        }
        for sig in signatures.get(expected_type, []):
            if content.startswith(sig):
                return True
        return False

    @staticmethod
    def check_executable(content: bytes) -> bool:
        """Check if content is an executable."""
        for sig, desc in FileValidator.EXECUTABLE_SIGNATURES.items():
            if content.startswith(sig):
                return True
        return False

    @staticmethod
    def sanitize_filename(filename: str) -> str:
        """Sanitize filename for safe storage."""
        # Remove path components
        filename = os.path.basename(filename)
        # Remove dangerous chars
        filename = re.sub(r'[^a-zA-Z0-9._-]', '_', filename)
        # Limit length
        name, ext = os.path.splitext(filename)
        if len(name) > 100:
            name = name[:100]
        return name + ext

    @staticmethod
    def generate_safe_filename(original: str, prefix: str = "") -> str:
        """Generate safe unique filename."""
        sanitized = FileValidator.sanitize_filename(original)
        name, ext = os.path.splitext(sanitized)
        # Add hash for uniqueness
        hash_suffix = hashlib.md5(original.encode()).hexdigest()[:8]
        return f"{prefix}{name}_{hash_suffix}{ext}"

class UploadManager:
    """Manage file uploads with security policies."""

    def __init__(self, policy: UploadPolicy):
        self.policy = policy

    def validate_upload(self, filename: str, content: bytes,
                        mime_type: str = "") -> tuple[bool, str]:
        """Validate upload against policy."""
        # Check file size
        size_mb = len(content) / (1024 * 1024)
        if size_mb > self.policy.max_size_mb:
            return False, f"File too large: {size_mb:.1f}MB > {self.policy.max_size_mb}MB"

        # Check file type
        file_type = FileValidator.get_file_type(filename, mime_type)
        if file_type == FileType.EXECUTABLE:
            return False, "Executable files not allowed"
        if file_type == FileType.SCRIPT:
            return False, "Script files not allowed"
        if file_type.value not in self.policy.allowed_types:
            return False, f"File type not allowed: {file_type.value}"

        # Check extension
        if self.policy.allowed_extensions:
            if not FileValidator.check_extension(filename, self.policy.allowed_extensions):
                return False, "File extension not allowed"

        # Check magic bytes for images
        if file_type == FileType.IMAGE and mime_type:
            if not FileValidator.check_magic_bytes(content, mime_type):
                return False, "File content doesn't match declared type"

        # Check for executable content
        if FileValidator.check_executable(content):
            return False, "Executable content detected"

        return True, "OK"

    def process_upload(self, filename: str, content: bytes,
                       mime_type: str = "") -> dict:
        """Process upload with full security."""
        valid, reason = self.validate_upload(filename, content, mime_type)
        if not valid:
            return {"success": False, "error": reason}

        safe_name = FileValidator.generate_safe_filename(filename)
        return {
            "success": True,
            "filename": safe_name,
            "original": filename,
            "size": len(content),
            "mime_type": mime_type,
            "stored_outside_webroot": self.policy.store_outside_webroot,
        }

def detect_upload_vulnerabilities(code: str) -> list[str]:
    """Detect insecure file upload patterns."""
    issues = []
    code_lower = code.lower()
    patterns = {
        "no_extension_check": ["filename", "upload", "save"] ,
        "direct_save": ["open(", "write(", "save_as("],
        "no_size_limit": ["upload", "file", "content"],
        "webroot_storage": ["static", "media", "uploads", "public"],
        "no_type_check": ["content_type", "mime", "filetype"],
    }
    for issue, kws in patterns.items():
        if all(kw in code_lower for kw in kws):
            issues.append(f"Potential {issue}")
    return issues
