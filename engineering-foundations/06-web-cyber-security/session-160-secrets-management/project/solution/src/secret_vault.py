"""Secrets management: vault, env vars, rotation, leak detection."""
import os, re, json, time, hashlib, hmac, secrets as sec
import base64
from dataclasses import dataclass, field
from enum import Enum

class SecretType(Enum):
    API_KEY = "api_key"
    DB_PASSWORD = "db_password"
    JWT_SECRET = "jwt_secret"
    ENCRYPTION_KEY = "encryption_key"
    CERTIFICATE = "certificate"
    OAUTH_SECRET = "oauth_secret"

@dataclass
class Secret:
    name: str
    value: str
    secret_type: SecretType
    environment: str  # dev, staging, prod
    created_at: float
    rotated_at: float = None
    version: int = 1
    ttl_days: int = None

class SecretStore:
    """Secure secret storage — never log or expose values."""

    def __init__(self):
        self._secrets = {}  # name -> Secret
        self._audit_log = []

    def store(self, name: str, value: str, secret_type: SecretType,
              environment: str = "dev", ttl_days: int = None) -> Secret:
        """Store a secret."""
        if not name or not value:
            raise ValueError("Name and value required")
        if name in self._secrets:
            raise ValueError(f"Secret '{name}' already exists — use rotate()")
        secret = Secret(
            name=name,
            value=value,
            secret_type=secret_type,
            environment=environment,
            created_at=time.time(),
            ttl_days=ttl_days,
        )
        self._secrets[name] = secret
        self._audit("store", name, environment)
        return secret

    def get(self, name: str, environment: str = None) -> str | None:
        """Retrieve secret value."""
        secret = self._secrets.get(name)
        if not secret:
            return None
        if environment and secret.environment != environment:
            return None
        if secret.ttl_days:
            age_days = (time.time() - secret.created_at) / 86400
            if age_days > secret.ttl_days:
                return None  # Expired
        self._audit("access", name, secret.environment)
        return secret.value

    def rotate(self, name: str, new_value: str = None) -> str:
        """Rotate a secret — generate new or use provided."""
        secret = self._secrets.get(name)
        if not secret:
            raise ValueError(f"Secret '{name}' not found")
        if new_value is None:
            # Auto-generate based on type
            new_value = self._generate_secret(secret.secret_type)
        secret.value = new_value
        secret.version += 1
        secret.rotated_at = time.time()
        self._audit("rotate", name, secret.environment)
        return new_value

    def delete(self, name: str) -> bool:
        """Delete a secret."""
        if name in self._secrets:
            env = self._secrets[name].environment
            del self._secrets[name]
            self._audit("delete", name, env)
            return True
        return False

    def list_secrets(self) -> list[dict]:
        """List secret metadata (never values)."""
        return [
            {
                "name": s.name,
                "type": s.secret_type.value,
                "environment": s.environment,
                "version": s.version,
                "created_at": s.created_at,
                "rotated_at": s.rotated_at,
                "ttl_days": s.ttl_days,
            }
            for s in self._secrets.values()
        ]

    def _generate_secret(self, secret_type: SecretType) -> str:
        """Generate appropriate secret value."""
        if secret_type == SecretType.ENCRYPTION_KEY:
            return base64.b64encode(sec.token_bytes(32)).decode()
        elif secret_type == SecretType.JWT_SECRET:
            return sec.token_urlsafe(64)
        elif secret_type == SecretType.DB_PASSWORD:
            return sec.token_urlsafe(32)
        else:
            return sec.token_urlsafe(48)

    def _audit(self, action: str, name: str, environment: str):
        """Audit log — never log values."""
        self._audit_log.append({
            "action": action,
            "name": name,
            "environment": environment,
            "timestamp": time.time(),
        })

    def get_audit_log(self) -> list[dict]:
        return list(self._audit_log)

class EnvVarManager:
    """Manage environment variables securely."""

    SENSITIVE_PATTERNS = [
        r"(?i)(password|passwd|pwd|secret|key|token|api_key|apikey|auth|credential|private)",
    ]

    @staticmethod
    def is_sensitive(name: str) -> bool:
        """Check if env var name suggests sensitive data."""
        return any(re.search(p, name) for p in EnvVarManager.SENSITIVE_PATTERNS)

    @staticmethod
    def load_env_file(path: str) -> dict:
        """Load .env file (simple parser)."""
        env = {}
        try:
            with open(path, "r") as f:
                for line in f:
                    line = line.strip()
                    if not line or line.startswith("#"):
                        continue
                    if "=" in line:
                        key, value = line.split("=", 1)
                        env[key.strip()] = value.strip().strip('"').strip("'")
        except FileNotFoundError:
            pass
        return env

    @staticmethod
    def validate_env(env: dict) -> list[str]:
        """Validate environment variables."""
        issues = []
        for name, value in env.items():
            if EnvVarManager.is_sensitive(name):
                if not value:
                    issues.append(f"{name}: empty sensitive value")
                if len(value) < 16 and "key" in name.lower():
                    issues.append(f"{name}: suspiciously short for a key")
            if value and re.search(r"(?i)(password|secret|token)\s*=", value):
                issues.append(f"{name}: value contains credential pattern")
        return issues

class SecretScanner:
    """Scan code/files for leaked secrets."""

    PATTERNS = [
        (r"(?i)(api[_-]?key|apikey)\s*[:=]\s*['\"]([a-zA-Z0-9_\-]{20,})['\"]", "API key"),
        (r"(?i)(password|passwd|pwd)\s*[:=]\s*['\"]([^'\"]{8,})['\"]", "Password"),
        (r"(?i)(secret|token)\s*[:=]\s*['\"]([a-zA-Z0-9_\-]{20,})['\"]", "Secret/Token"),
        (r"-----BEGIN (RSA |EC |DSA )?PRIVATE KEY-----", "Private key"),
        (r"AKIA[0-9A-Z]{16}", "AWS access key"),
        (r"ghp_[a-zA-Z0-9]{36}", "GitHub token"),
        (r"sk-[a-zA-Z0-9]{48}", "OpenAI/Stripe key"),
        (r"xox[baprs]-[a-zA-Z0-9\-]+", "Slack token"),
    ]

    @staticmethod
    def scan_text(text: str) -> list[dict]:
        """Scan text for secrets."""
        findings = []
        for pattern, description in SecretScanner.PATTERNS:
            for match in re.finditer(pattern, text):
                findings.append({
                    "type": description,
                    "match": match.group(0)[:20] + "...",  # Truncate for safety
                    "position": match.start(),
                })
        return findings

class SecretsManager:
    """Unified secrets management interface."""

    def __init__(self):
        self.store = SecretStore()

    def setup_production_secrets(self):
        """Initialize production secrets."""
        secrets = [
            ("DB_PASSWORD", SecretType.DB_PASSWORD, 90),
            ("JWT_SECRET", SecretType.JWT_SECRET, 30),
            ("API_KEY", SecretType.API_KEY, 180),
            ("ENCRYPTION_KEY", SecretType.ENCRYPTION_KEY, 365),
        ]
        for name, stype, ttl in secrets:
            value = self.store._generate_secret(stype)
            self.store.store(name, value, stype, "prod", ttl_days=ttl)

    def get_secret(self, name: str) -> str | None:
        return self.store.get(name, "prod")
