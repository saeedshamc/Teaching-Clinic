"""Cryptographic failures lab — hashing, encryption, TLS analysis."""
import hashlib, hmac, os, base64, json, time
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives import hashes, padding
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives.asymmetric import rsa, padding as asym_padding
from cryptography.hazmat.primitives import serialization

# ---------- Weak vs Strong hashing ----------

def hash_weak(data: str) -> str:
    """INSECURE: MD5/SHA1 for passwords."""
    return hashlib.md5(data.encode()).hexdigest()

def hash_password(password: str, salt: bytes = None) -> dict:
    """SECURE: PBKDF2 with salt."""
    if salt is None:
        salt = os.urandom(16)
    dk = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=600_000,  # OWASP 2023 recommendation
    )
    key = dk.derive(password.encode())
    return {
        "hash": base64.b64encode(key).decode(),
        "salt": base64.b64encode(salt).decode(),
        "iterations": 600_000,
        "algorithm": "pbkdf2-sha256",
    }

def verify_password(password: str, stored: dict) -> bool:
    """Verify password against stored hash."""
    salt = base64.b64decode(stored["salt"])
    dk = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=stored["iterations"],
    )
    key = dk.derive(password.encode())
    return hmac.compare_digest(
        base64.b64encode(key).decode(),
        stored["hash"]
    )

# ---------- Encryption ----------

def encrypt_aes_gcm(plaintext: str, key: bytes) -> dict:
    """AES-256-GCM authenticated encryption."""
    iv = os.urandom(12)  # 96-bit nonce for GCM
    cipher = Cipher(algorithms.AES(key), modes.GCM(iv))
    encryptor = cipher.encryptor()
    ciphertext = encryptor.update(plaintext.encode()) + encryptor.finalize()
    return {
        "ciphertext": base64.b64encode(ciphertext).decode(),
        "iv": base64.b64encode(iv).decode(),
        "tag": base64.b64encode(encryptor.tag).decode(),
    }

def decrypt_aes_gcm(data: dict, key: bytes) -> str:
    """Decrypt AES-256-GCM."""
    iv = base64.b64decode(data["iv"])
    ciphertext = base64.b64decode(data["ciphertext"])
    tag = base64.b64decode(data["tag"])
    cipher = Cipher(algorithms.AES(key), modes.GCM(iv, tag))
    decryptor = cipher.decryptor()
    return (decryptor.update(ciphertext) + decryptor.finalize()).decode()

# ---------- TLS analysis ----------

def analyze_tls_config(config: dict) -> list[str]:
    """Check TLS configuration for weaknesses."""
    issues = []
    if config.get("protocol") in ("SSLv3", "TLSv1.0", "TLSv1.1"):
        issues.append(f"Weak protocol: {config['protocol']} — use TLS 1.2+")
    if config.get("cipher") in ("RC4", "DES", "3DES", "NULL", "EXPORT"):
        issues.append(f"Weak cipher: {config['cipher']}")
    if not config.get("hsts", False):
        issues.append("HSTS not enabled")
    if not config.get("cert_valid", True):
        issues.append("Certificate invalid or expired")
    if config.get("key_size", 2048) < 2048:
        issues.append(f"Weak key size: {config.get('key_size')} — use ≥2048")
    return issues

# ---------- Secrets detection ----------

def detect_hardcoded_secrets(code: str) -> list[dict]:
    """Find hardcoded secrets in code."""
    findings = []
    patterns = [
        ("password", r'(?:password|passwd|pwd)\s*=\s*["\'][^"\']+["\']'),
        ("api_key", r'(?:api_key|apikey|api-key)\s*=\s*["\'][^"\']+["\']'),
        ("secret", r'(?:secret|token|private_key)\s*=\s*["\'][^"\']+["\']'),
        ("aws_key", r'AKIA[0-9A-Z]{16}'),
        ("private_key_block", r'-----BEGIN.*PRIVATE KEY-----'),
    ]
    import re
    for name, pattern in patterns:
        for match in re.finditer(pattern, code, re.IGNORECASE):
            findings.append({
                "type": name,
                "match": match.group()[:50],
                "line": code[:match.start()].count("\n") + 1,
            })
    return findings
