import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from hash_lab import *

def test_pbkdf2_hash_verify():
    stored = PasswordHasher.hash_pbkdf2("correct-password")
    assert stored["algorithm"] == "pbkdf2-sha256"
    assert PasswordHasher.verify_pbkdf2(stored, "correct-password")
    assert not PasswordHasher.verify_pbkdf2(stored, "wrong-password")

def test_pbkdf2_unique_salt():
    h1 = PasswordHasher.hash_pbkdf2("same")
    h2 = PasswordHasher.hash_pbkdf2("same")
    assert h1["salt"] != h2["salt"]
    assert h1["hash"] != h2["hash"]

def test_scrypt_hash_verify():
    stored = PasswordHasher.hash_scrypt("test-password")
    assert stored["algorithm"] == "scrypt"
    assert PasswordHasher.verify_scrypt(stored, "test-password")
    assert not PasswordHasher.verify_scrypt(stored, "wrong")

def test_weak_hash_detection():
    result = WeakHashDetector.analyze_hash_algorithm("md5")
    assert not result["safe"]
    result = WeakHashDetector.analyze_hash_algorithm("pbkdf2-sha256")
    assert result["safe"]
    result = WeakHashDetector.analyze_hash_algorithm("argon2id")
    assert result["safe"]
    result = WeakHashDetector.analyze_hash_algorithm("sha256")
    assert not result["safe"]

def test_scan_weak_hash_code():
    code = '''
    import hashlib
    password_hash = hashlib.md5(password.encode()).hexdigest()
    token = hashlib.sha1(data.encode()).hexdigest()
    '''
    findings = WeakHashDetector.scan_code_for_weak_hash(code)
    assert len(findings) >= 2
    assert any("MD5" in f["desc"] for f in findings)

def test_hash_timing():
    t0 = time.time()
    PasswordHasher.hash_pbkdf2("test")
    pbkdf2_time = time.time() - t0
    assert pbkdf2_time > 0.01
