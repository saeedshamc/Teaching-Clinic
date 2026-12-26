"""JWT deep dive — structure, signing, verification, attacks."""
import json, hmac, hashlib, base64, time
from dataclasses import dataclass
from enum import Enum

class JWTAlgorithm(Enum):
    HS256 = "HS256"  # HMAC-SHA256 (symmetric)
    RS256 = "RS256"  # RSA-SHA256 (asymmetric)
    ES256 = "ES256"  # ECDSA-SHA256
    NONE = "none"    # NO SIGNATURE — insecure!

@dataclass
class JWTHeader:
    alg: str
    typ: str = "JWT"
    kid: str = None  # key ID for key rotation

@dataclass
class JWTClaims:
    iss: str = None      # issuer
    sub: str = None      # subject (user ID)
    aud: str = None      # audience
    exp: int = None      # expiration
    nbf: int = None      # not before
    iat: int = None      # issued at
    jti: str = None      # JWT ID (unique)

class JWTCodec:
    """JWT encode/decode with proper validation."""

    @staticmethod
    def b64encode(data: bytes) -> str:
        return base64.urlsafe_b64encode(data).decode().rstrip("=")

    @staticmethod
    def b64decode(data: str) -> bytes:
        # Add padding
        padding = 4 - len(data) % 4
        if padding != 4:
            data += "=" * padding
        return base64.urlsafe_b64decode(data)

    @staticmethod
    def encode(header: dict, payload: dict, secret: bytes = None,
               algorithm: str = "HS256") -> str:
        """Encode JWT."""
        h = JWTCodec.b64encode(json.dumps(header).encode())
        p = JWTCodec.b64encode(json.dumps(payload).encode())
        message = f"{h}.{p}"

        if algorithm == "none":
            return f"{message}."
        elif algorithm == "HS256":
            sig = hmac.new(secret, message.encode(), hashlib.sha256).digest()
            s = JWTCodec.b64encode(sig)
            return f"{message}.{s}"
        else:
            raise ValueError(f"Unsupported algorithm: {algorithm}")

    @staticmethod
    def decode(token: str, secret: bytes = None,
               verify_signature: bool = True,
               verify_exp: bool = True,
               verify_aud: str = None,
               allowed_algorithms: list = None) -> dict:
        """Decode and verify JWT."""
        try:
            parts = token.split(".")
            if len(parts) != 3:
                raise ValueError("Invalid JWT format")

            h_b64, p_b64, s_b64 = parts
            header = json.loads(JWTCodec.b64decode(h_b64))
            payload = json.loads(JWTCodec.b64decode(p_b64))

            # Check algorithm
            alg = header.get("alg", "")
            if allowed_algorithms and alg not in allowed_algorithms:
                raise ValueError(f"Algorithm not allowed: {alg}")
            if alg == "none" and verify_signature:
                raise ValueError("Algorithm 'none' not allowed")

            # Verify signature
            if verify_signature and alg == "HS256":
                message = f"{h_b64}.{p_b64}"
                expected_sig = hmac.new(secret, message.encode(), hashlib.sha256).digest()
                actual_sig = JWTCodec.b64decode(s_b64)
                if not hmac.compare_digest(expected_sig, actual_sig):
                    raise ValueError("Invalid signature")

            # Verify expiration
            if verify_exp and "exp" in payload:
                if time.time() > payload["exp"]:
                    raise ValueError("Token expired")

            # Verify not before
            if "nbf" in payload and time.time() < payload["nbf"]:
                raise ValueError("Token not yet valid")

            # Verify audience
            if verify_aud and "aud" in payload:
                if payload["aud"] != verify_aud:
                    raise ValueError("Invalid audience")

            return {"header": header, "payload": payload}

        except (ValueError, json.JSONDecodeError, Exception) as e:
            raise ValueError(f"JWT validation failed: {e}")

class JWTValidator:
    """JWT security validation."""

    @staticmethod
    def check_claims(payload: dict) -> list[str]:
        """Check JWT claims for security issues."""
        issues = []
        # Missing expiration
        if "exp" not in payload:
            issues.append("Missing expiration claim")
        # Missing issuer
        if "iss" not in payload:
            issues.append("Missing issuer claim")
        # Missing audience
        if "aud" not in payload:
            issues.append("Missing audience claim")
        # Sensitive data in payload
        sensitive = ["password", "ssn", "credit_card", "secret"]
        for key in payload:
            if any(s in key.lower() for s in sensitive):
                issues.append(f"Sensitive data in JWT: {key}")
        # Very long expiry
        if "exp" in payload and "iat" in payload:
            ttl = payload["exp"] - payload["iat"]
            if ttl > 86400:  # > 24 hours
                issues.append(f"Long token lifetime: {ttl/3600:.1f} hours")
        return issues

    @staticmethod
    def detect_jwt_attacks(token: str) -> list[str]:
        """Detect common JWT attacks."""
        attacks = []
        try:
            parts = token.split(".")
            header = json.loads(JWTCodec.b64decode(parts[0]))
            payload = json.loads(JWTCodec.b64decode(parts[1]))

            # Algorithm confusion
            if header.get("alg") == "none":
                attacks.append("Algorithm 'none' attack")
            if header.get("alg") == "HS256" and len(parts[2]) == 0:
                attacks.append("Empty signature")

            # Suspicious claims
            if payload.get("role") == "admin" and payload.get("sub", "").startswith("guest"):
                attacks.append("Privilege escalation attempt")

            # Kid injection
            if "kid" in header and "../" in str(header["kid"]):
                attacks.append("Path traversal in kid")
            if "kid" in header and "'" in str(header["kid"]):
                attacks.append("SQL injection in kid")

        except Exception:
            attacks.append("Malformed JWT")

        return attacks
