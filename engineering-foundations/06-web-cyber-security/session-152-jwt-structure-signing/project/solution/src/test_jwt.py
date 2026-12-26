import sys, os, time, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from jwt_lab import *

SECRET = b"test-secret-key-32bytes-long-1234"

def test_jwt_encode_decode():
    header = {"alg": "HS256", "typ": "JWT"}
    payload = {
        "iss": "clinic-api",
        "sub": "user-123",
        "aud": "clinic-app",
        "iat": int(time.time()),
        "exp": int(time.time()) + 3600,
    }
    token = JWTCodec.encode(header, payload, SECRET, "HS256")
    result = JWTCodec.decode(token, SECRET, verify_aud="clinic-app")
    assert result["payload"]["sub"] == "user-123"
    assert result["payload"]["iss"] == "clinic-api"

def test_jwt_wrong_secret():
    token = JWTCodec.encode({"alg": "HS256"}, {"sub": "user1", "exp": time.time()+3600}, SECRET)
    with pytest.raises(ValueError):
        JWTCodec.decode(token, b"wrong-secret")

def test_jwt_expired():
    token = JWTCodec.encode({"alg": "HS256"}, {"sub": "user1", "exp": time.time()-100}, SECRET)
    with pytest.raises(ValueError):
        JWTCodec.decode(token, SECRET)

def test_jwt_algorithm_none_attack():
    h = JWTCodec.b64encode(json.dumps({"alg": "none", "typ": "JWT"}).encode())
    p = JWTCodec.b64encode(json.dumps({"sub": "admin", "role": "admin"}).encode())
    token = f"{h}.{p}."
    with pytest.raises(ValueError):
        JWTCodec.decode(token, SECRET, verify_signature=True)
    result = JWTCodec.decode(token, SECRET, verify_signature=False, verify_exp=False)
    assert result["payload"]["sub"] == "admin"

def test_jwt_algorithm_confusion():
    token = JWTCodec.encode({"alg": "HS256"}, {"sub": "user1", "exp": time.time()+3600}, SECRET)
    with pytest.raises(ValueError):
        JWTCodec.decode(token, SECRET, allowed_algorithms=["RS256"])

def test_jwt_claims_validation():
    good = {"iss": "api", "sub": "u1", "aud": "app", "iat": time.time(), "exp": time.time()+3600}
    issues = JWTValidator.check_claims(good)
    assert len(issues) == 0
    bad = {"sub": "u1", "exp": time.time()+86400*7}
    issues = JWTValidator.check_claims(bad)
    assert len(issues) >= 2

def test_jwt_attack_detection():
    h = JWTCodec.b64encode(json.dumps({"alg": "none"}).encode())
    p = JWTCodec.b64encode(json.dumps({"sub": "admin"}).encode())
    token = f"{h}.{p}."
    attacks = JWTValidator.detect_jwt_attacks(token)
    assert "Algorithm 'none' attack" in attacks

    h2 = JWTCodec.b64encode(json.dumps({"alg": "HS256", "kid": "../../etc/passwd"}).encode())
    p2 = JWTCodec.b64encode(json.dumps({"sub": "u1"}).encode())
    token2 = f"{h2}.{p2}.fakesig"
    attacks2 = JWTValidator.detect_jwt_attacks(token2)
    assert any("traversal" in a for a in attacks2)

def test_jwt_sensitive_data():
    payload = {"sub": "u1", "password": "secret123", "exp": time.time()+3600}
    issues = JWTValidator.check_claims(payload)
    assert any("password" in i.lower() for i in issues)
