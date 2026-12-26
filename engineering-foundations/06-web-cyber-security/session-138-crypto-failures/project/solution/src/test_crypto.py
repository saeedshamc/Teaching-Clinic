import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from crypto_lab import *

def test_password_hashing():
    stored = hash_password("correct-horse-battery-staple")
    assert stored["algorithm"] == "pbkdf2-sha256"
    assert stored["iterations"] == 600_000
    assert verify_password("correct-horse-battery-staple", stored)
    assert not verify_password("wrong-password", stored)

def test_password_salt_unique():
    h1 = hash_password("same-password")
    h2 = hash_password("same-password")
    assert h1["salt"] != h2["salt"]  # different salts
    assert h1["hash"] != h2["hash"]  # different hashes

def test_weak_hash_detectable():
    weak = hash_weak("password")
    assert len(weak) == 32  # MD5 hex
    # MD5 is fast — brute-forceable
    # PBKDF2 is slow — 600k iterations
    t0 = time.time()
    hash_password("test")
    pbkdf2_time = time.time() - t0
    assert pbkdf2_time > 0.01  # takes measurable time

def test_aes_gcm_encryption():
    key = os.urandom(32)  # AES-256
    plaintext = "sensitive patient data"
    encrypted = encrypt_aes_gcm(plaintext, key)
    assert encrypted["ciphertext"] != plaintext
    decrypted = decrypt_aes_gcm(encrypted, key)
    assert decrypted == plaintext

def test_aes_gcm_wrong_key():
    key1 = os.urandom(32)
    key2 = os.urandom(32)
    encrypted = encrypt_aes_gcm("secret", key1)
    with pytest.raises(Exception):
        decrypt_aes_gcm(encrypted, key2)

def test_tls_analysis():
    bad_tls = {"protocol": "TLSv1.0", "cipher": "RC4", "hsts": False, "key_size": 1024}
    issues = analyze_tls_config(bad_tls)
    assert len(issues) >= 3
    good_tls = {"protocol": "TLSv1.3", "cipher": "AES-256-GCM", "hsts": True, "key_size": 4096}
    assert analyze_tls_config(good_tls) == []

def test_hardcoded_secrets():
    code = '''
    DB_PASSWORD = "supersecret123"
    API_KEY = "sk-abc123def456"
    def connect():
        return connect(db, password="mypassword")
    '''
    findings = detect_hardcoded_secrets(code)
    assert len(findings) >= 2
    assert any(f["type"] == "password" for f in findings)
    assert any(f["type"] == "api_key" for f in findings)
