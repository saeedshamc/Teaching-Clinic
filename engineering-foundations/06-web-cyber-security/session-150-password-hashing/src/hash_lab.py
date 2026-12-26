"""Password hashing deep dive — Argon2, bcrypt, PBKDF2, scrypt."""
import hashlib, os, hmac, base64, time, secrets

# Try to import argon2/bcrypt if available
try:
    from argon2 import PasswordHasher
    from argon2.exceptions import VerifyMismatchError, VerificationError
    ARGON2_AVAILABLE = True
except ImportError:
    ARGON2_AVAILABLE = False

try:
    import bcrypt
    BCRYPT_AVAILABLE = True
except ImportError:
    BCRYPT_AVAILABLE = False

class PasswordHasher:
    """Unified password hashing interface."""

    @staticmethod
    def hash_argon2(password: str) -> str:
        """Argon2id — recommended (memory-hard)."""
        if not ARGON2_AVAILABLE:
            raise ImportError("argon2-cffi not installed")
        ph = PasswordHasher(
            time_cost=3,        # iterations
            memory_cost=65536,  # 64MB
            parallelism=4,      # threads
            hash_len=32,
            salt_len=16,
        )
        return ph.hash(password)

    @staticmethod
    def verify_argon2(hash_str: str, password: str) -> bool:
        if not ARGON2_AVAILABLE:
            raise ImportError("argon2-cffi not installed")
        ph = PasswordHasher()
        try:
            ph.verify(hash_str, password)
            return True
        except (VerifyMismatchError, VerificationError):
            return False

    @staticmethod
    def hash_bcrypt(password: str, rounds: int = 12) -> str:
        """bcrypt — widely supported."""
        if not BCRYPT_AVAILABLE:
            raise ImportError("bcrypt not installed")
        salt = bcrypt.gensalt(rounds=rounds)
        return bcrypt.hashpw(password.encode(), salt).decode()

    @staticmethod
    def verify_bcrypt(hash_str: str, password: str) -> bool:
        if not BCRYPT_AVAILABLE:
            raise ImportError("bcrypt not installed")
        try:
            return bcrypt.checkpw(password.encode(), hash_str.encode())
        except ValueError:
            return False

    @staticmethod
    def hash_pbkdf2(password: str, iterations: int = 600_000) -> dict:
        """PBKDF2-SHA256 — built into hashlib."""
        salt = os.urandom(16)
        dk = hashlib.pbkdf2_hmac('sha256', password.encode(), salt, iterations)
        return {
            "algorithm": "pbkdf2-sha256",
            "hash": base64.b64encode(dk).decode(),
            "salt": base64.b64encode(salt).decode(),
            "iterations": iterations,
        }

    @staticmethod
    def verify_pbkdf2(stored: dict, password: str) -> bool:
        """Verify PBKDF2 hash."""
        salt = base64.b64decode(stored["salt"])
        dk = hashlib.pbkdf2_hmac(
            'sha256', password.encode(), salt, stored["iterations"]
        )
        return hmac.compare_digest(
            base64.b64encode(dk).decode(),
            stored["hash"]
        )

    @staticmethod
    def hash_scrypt(password: str) -> dict:
        """scrypt — memory-hard KDF."""
        salt = os.urandom(16)
        # n=2^14, r=8, p=1 (reasonable params)
        dk = hashlib.scrypt(
            password.encode(), salt=salt, n=16384, r=8, p=1, dklen=32
        )
        return {
            "algorithm": "scrypt",
            "hash": base64.b64encode(dk).decode(),
            "salt": base64.b64encode(salt).decode(),
            "params": {"n": 16384, "r": 8, "p": 1},
        }

    @staticmethod
    def verify_scrypt(stored: dict, password: str) -> bool:
        salt = base64.b64decode(stored["salt"])
        params = stored.get("params", {"n": 16384, "r": 8, "p": 1})
        dk = hashlib.scrypt(
            password.encode(), salt=salt,
            n=params["n"], r=params["r"], p=params["p"], dklen=32
        )
        return hmac.compare_digest(
            base64.b64encode(dk).decode(),
            stored["hash"]
        )

class WeakHashDetector:
    """Detect weak hashing algorithms."""

    WEAK_ALGORITHMS = {
        "md5": "Broken — collisions found, too fast",
        "sha1": "Broken — collision attacks",
        "sha256": "Too fast for passwords — use KDF",
        "sha512": "Too fast for passwords — use KDF",
        "des": "Broken — small key",
        "rc4": "Broken — biases",
    }

    STRONG_KDFS = ["argon2", "bcrypt", "pbkdf2", "scrypt"]

    @staticmethod
    def analyze_hash_algorithm(algorithm: str) -> dict:
        """Analyze if algorithm is suitable for passwords."""
        algo_lower = algorithm.lower()
        for strong in WeakHashDetector.STRONG_KDFS:
            if strong in algo_lower:
                return {
                    "algorithm": algorithm,
                    "safe": True,
                    "reason": f"{strong} is a proper KDF",
                }
        for weak, reason in WeakHashDetector.WEAK_ALGORITHMS.items():
            if weak in algo_lower:
                return {
                    "algorithm": algorithm,
                    "safe": False,
                    "reason": reason,
                    "recommendation": "Use Argon2id or bcrypt",
                }
        return {
            "algorithm": algorithm,
            "safe": False,
            "reason": "Unknown algorithm — verify suitability",
        }

    @staticmethod
    def scan_code_for_weak_hash(code: str) -> list[dict]:
        """Scan code for weak hash usage."""
        findings = []
        weak_patterns = [
            (r'hashlib\.md5', "MD5 hashing"),
            (r'hashlib\.sha1', "SHA1 hashing"),
            (r'hashlib\.sha256.*password', "SHA256 for password"),
            (r'\.encode\(\)\.hexdigest\(\)', "Generic hexdigest (check algorithm)"),
            (r'md5\(', "MD5 call"),
            (r'sha1\(', "SHA1 call"),
        ]
        for i, line in enumerate(code.splitlines(), 1):
            for pattern, desc in weak_patterns:
                if re.search(pattern, line, re.IGNORECASE):
                    findings.append({
                        "line": i,
                        "type": "weak_hash",
                        "desc": desc,
                        "code": line.strip(),
                    })
        return findings

import re
