import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from secret_vault import *

def test_store_and_get():
    store = SecretStore()
    store.store("API_KEY", "sk-test123", SecretType.API_KEY, "prod")
    assert store.get("API_KEY", "prod") == "sk-test123"
    assert store.get("API_KEY", "dev") is None

def test_duplicate_secret():
    store = SecretStore()
    store.store("KEY", "value1", SecretType.API_KEY)
    with pytest.raises(ValueError):
        store.store("KEY", "value2", SecretType.API_KEY)

def test_rotate_secret():
    store = SecretStore()
    store.store("KEY", "old_value", SecretType.API_KEY)
    new_val = store.rotate("KEY")
    assert new_val != "old_value"
    assert store.get("KEY") == new_val
    secrets_list = store.list_secrets()
    assert secrets_list[0]["version"] == 2

def test_delete_secret():
    store = SecretStore()
    store.store("KEY", "value", SecretType.API_KEY)
    assert store.delete("KEY") is True
    assert store.get("KEY") is None

def test_secret_expiry():
    store = SecretStore()
    store.store("KEY", "value", SecretType.API_KEY, ttl_days=1)
    store._secrets["KEY"].created_at = time.time() - 2 * 86400
    assert store.get("KEY") is None

def test_list_secrets_no_values():
    store = SecretStore()
    store.store("KEY1", "secret1", SecretType.API_KEY)
    store.store("KEY2", "secret2", SecretType.DB_PASSWORD)
    secrets = store.list_secrets()
    assert len(secrets) == 2
    for s in secrets:
        assert "value" not in s

def test_env_var_sensitive_detection():
    assert EnvVarManager.is_sensitive("DATABASE_PASSWORD")
    assert EnvVarManager.is_sensitive("API_KEY")
    assert EnvVarManager.is_sensitive("JWT_SECRET")
    assert not EnvVarManager.is_sensitive("APP_NAME")
    assert not EnvVarManager.is_sensitive("DEBUG_MODE")

def test_env_validation():
    env = {
        "DATABASE_PASSWORD": "short",
        "API_KEY": "",
        "APP_NAME": "MyApp",
    }
    issues = EnvVarManager.validate_env(env)
    assert len(issues) > 0

def test_secret_scanner():
    text = '''
    api_key = "sk-123456789012345678901234567890123456789012345678"
    password = "mypassword123"
    # Safe comment
    '''
    findings = SecretScanner.scan_text(text)
    assert len(findings) >= 1
    types = [f["type"] for f in findings]
    assert any("API key" in t or "Password" in t for t in types)

def test_secret_scanner_private_key():
    text = "-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA..."
    findings = SecretScanner.scan_text(text)
    assert len(findings) > 0
    assert any("Private key" in f["type"] for f in findings)

def test_audit_log():
    store = SecretStore()
    store.store("KEY", "value", SecretType.API_KEY)
    store.get("KEY")
    store.rotate("KEY")
    store.delete("KEY")
    log = store.get_audit_log()
    actions = [e["action"] for e in log]
    assert "store" in actions
    assert "access" in actions
    assert "rotate" in actions
    assert "delete" in actions

def test_secrets_manager():
    mgr = SecretsManager()
    mgr.setup_production_secrets()
    secrets = mgr.store.list_secrets()
    assert len(secrets) >= 4
    for s in secrets:
        assert mgr.store.get(s["name"], "prod") is not None
