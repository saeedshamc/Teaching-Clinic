import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from totp_lab import *

def test_totp_generate_verify():
    totp = TOTP()
    code = totp.generate()
    assert len(code) == 6
    assert totp.verify(code)

def test_totp_wrong_code():
    totp = TOTP()
    assert not totp.verify("000000")

def test_totp_time_window():
    totp = TOTP()
    old_code = totp._hotp(int((time.time() - 35) / 30))
    assert totp.verify(old_code, window=1)
    assert not totp.verify(old_code, window=0)

def test_totp_secret_persistence():
    secret = TOTP.generate_secret()
    totp1 = TOTP(secret)
    totp2 = TOTP(secret)
    assert totp1.generate() == totp2.generate()

def test_totp_uri():
    totp = TOTP()
    uri = totp.get_totp_uri("user@example.com", "ClinicApp")
    assert "otpauth://totp/" in uri
    assert "secret=" in uri
    assert "ClinicApp" in uri

def test_hotp_generate_verify():
    hotp = HOTP()
    code = hotp.generate()
    hotp.counter = 1
    assert hotp.verify(code, window=5)

def test_sms_otp():
    sms = SMSOTP(length=6, ttl=60)
    code = sms.generate("user1")
    assert len(code) == 6
    assert sms.verify("user1", code)
    code2 = sms.generate("user2")
    assert not sms.verify("user2", "000000")

def test_sms_otp_expiry():
    sms = SMSOTP(ttl=0.1)
    sms.generate("user1")
    time.sleep(0.2)
    assert not sms.verify("user1", "123456")

def test_mfa_flow():
    mfa = MFAFlow()
    setup = mfa.setup_totp("user1")
    assert "secret" in setup
    assert "uri" in setup
    assert len(setup["backup_codes"]) == 8
    backup = setup["backup_codes"][0]
    assert mfa.verify_totp("user1", backup)
    assert not mfa.verify_totp("user1", backup)
