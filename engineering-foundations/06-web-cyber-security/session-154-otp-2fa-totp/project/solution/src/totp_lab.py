"""TOTP/OTP 2FA implementation."""
import hmac, hashlib, struct, time, secrets, base64

class TOTP:
    """Time-based One-Time Password (RFC 6238)."""

    def __init__(self, secret: bytes = None, digits: int = 6, period: int = 30):
        self.secret = secret or self.generate_secret()
        self.digits = digits
        self.period = period

    @staticmethod
    def generate_secret() -> bytes:
        """Generate random TOTP secret (160 bits)."""
        return secrets.token_bytes(20)

    @staticmethod
    def base32_encode(data: bytes) -> str:
        """Base32 encode for QR code."""
        return base64.b32encode(data).decode().rstrip("=")

    @staticmethod
    def base32_decode(data: str) -> bytes:
        """Base32 decode."""
        # Add padding
        padding = 8 - len(data) % 8
        if padding != 8:
            data += "=" * padding
        return base64.b32decode(data)

    def get_totp_uri(self, account: str, issuer: str = "ClinicApp") -> str:
        """Generate otpauth:// URI for QR code."""
        secret_b32 = self.base32_encode(self.secret)
        return f"otpauth://totp/{issuer}:{account}?secret={secret_b32}&issuer={issuer}&digits={self.digits}&period={self.period}"

    def _hotp(self, counter: int) -> str:
        """HOTP algorithm (RFC 4226)."""
        # Counter as 8-byte big-endian
        counter_bytes = struct.pack(">Q", counter)
        # HMAC-SHA1
        hmac_result = hmac.new(self.secret, counter_bytes, hashlib.sha1).digest()
        # Dynamic truncation
        offset = hmac_result[-1] & 0x0F
        code = struct.unpack(">I", hmac_result[offset:offset+4])[0] & 0x7FFFFFFF
        # Modulo to get digits
        return str(code % (10 ** self.digits)).zfill(self.digits)

    def generate(self, timestamp: float = None) -> str:
        """Generate current TOTP code."""
        if timestamp is None:
            timestamp = time.time()
        counter = int(timestamp) // self.period
        return self._hotp(counter)

    def verify(self, code: str, timestamp: float = None,
               window: int = 1) -> bool:
        """Verify TOTP code with time window."""
        if timestamp is None:
            timestamp = time.time()
        counter = int(timestamp) // self.period

        # Check current and adjacent time windows
        for i in range(-window, window + 1):
            test_counter = counter + i
            expected = self._hotp(test_counter)
            if hmac.compare_digest(code, expected):
                return True
        return False

class HOTP:
    """HMAC-based One-Time Password (counter-based)."""

    def __init__(self, secret: bytes = None, digits: int = 6):
        self.secret = secret or secrets.token_bytes(20)
        self.digits = digits
        self.counter = 0

    def generate(self) -> str:
        """Generate next HOTP code."""
        counter_bytes = struct.pack(">Q", self.counter)
        hmac_result = hmac.new(self.secret, counter_bytes, hashlib.sha1).digest()
        offset = hmac_result[-1] & 0x0F
        code = struct.unpack(">I", hmac_result[offset:offset+4])[0] & 0x7FFFFFFF
        self.counter += 1
        return str(code % (10 ** self.digits)).zfill(self.digits)

    def verify(self, code: str, window: int = 5) -> bool:
        """Verify HOTP code, checking recent counters."""
        start = max(0, self.counter - window)
        for i in range(start, self.counter + 1):
            counter_bytes = struct.pack(">Q", i)
            hmac_result = hmac.new(self.secret, counter_bytes, hashlib.sha1).digest()
            offset = hmac_result[-1] & 0x0F
            expected = struct.unpack(">I", hmac_result[offset:offset+4])[0] & 0x7FFFFFFF
            expected_code = str(expected % (10 ** self.digits)).zfill(self.digits)
            if hmac.compare_digest(code, expected_code):
                self.counter = i + 1  # sync counter
                return True
        return False

class SMSOTP:
    """SMS/Email OTP (less secure than TOTP)."""

    def __init__(self, length: int = 6, ttl: int = 300):
        self.length = length
        self.ttl = ttl
        self.pending = {}  # user_id -> {code, expires}

    def generate(self, user_id: str) -> str:
        """Generate OTP for user."""
        code = ''.join([str(secrets.randbelow(10)) for _ in range(self.length)])
        self.pending[user_id] = {
            "code": code,
            "expires": time.time() + self.ttl,
            "attempts": 0,
        }
        return code

    def verify(self, user_id: str, code: str, max_attempts: int = 3) -> bool:
        """Verify OTP code."""
        entry = self.pending.get(user_id)
        if not entry:
            return False
        if time.time() > entry["expires"]:
            del self.pending[user_id]
            return False
        if entry["attempts"] >= max_attempts:
            del self.pending[user_id]
            return False

        entry["attempts"] += 1
        if hmac.compare_digest(code, entry["code"]):
            del self.pending[user_id]
            return True
        return False

class MFAFlow:
    """Multi-factor authentication flow."""

    def __init__(self):
        self.totp = TOTP()
        self.sms_otp = SMSOTP()
        self.backup_codes = {}

    def setup_totp(self, user_id: str) -> dict:
        """Setup TOTP for user, return secret + URI."""
        user_totp = TOTP()
        self.backup_codes[user_id] = [secrets.token_hex(4) for _ in range(8)]
        return {
            "secret": self.totp.base32_encode(user_totp.secret),
            "uri": user_totp.get_totp_uri(f"user-{user_id}"),
            "backup_codes": self.backup_codes[user_id],
        }

    def verify_totp(self, user_id: str, code: str) -> bool:
        """Verify TOTP code."""
        # Check backup codes first
        if code in self.backup_codes.get(user_id, []):
            self.backup_codes[user_id].remove(code)
            return True
        # Check TOTP
        return self.totp.verify(code)

    def send_sms_otp(self, user_id: str) -> str:
        """Send SMS OTP (mock)."""
        return self.sms_otp.generate(user_id)

    def verify_sms_otp(self, user_id: str, code: str) -> bool:
        """Verify SMS OTP."""
        return self.sms_otp.verify(user_id, code)
