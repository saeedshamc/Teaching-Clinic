import pytest
import sys, os, tempfile; sys.path.insert(0, os.path.dirname(__file__))
from upload import *

@pytest.fixture
def handler():
    with tempfile.TemporaryDirectory() as d:
        yield FileUploadHandler(d)

def test_valid_upload(handler):
    result = handler.store(b"fake image data", "photo.jpg", "image/jpeg")
    assert result.filename == "photo.jpg"
    assert result.stored_name.endswith(".jpg")
    assert result.url.startswith("/uploads/")
    assert os.path.exists(os.path.join(handler.upload_dir, result.stored_name))

def test_reject_large(handler):
    big = b"x" * (11 * 1024 * 1024)
    try:
        handler.store(big, "big.jpg", "image/jpeg")
        assert False
    except ValueError as e:
        assert "too large" in str(e)

def test_reject_bad_type(handler):
    try:
        handler.store(b"data", "file.exe", "application/octet-stream")
        assert False
    except ValueError as e:
        assert "not allowed" in str(e) or "Dangerous" in str(e)

def test_reject_double_ext(handler):
    try:
        handler.store(b"data", "shell.php.jpg", "image/jpeg")
        assert False
    except ValueError as e:
        assert "extension" in str(e).lower() or "Suspicious" in str(e)

def test_reject_traversal(handler):
    try:
        handler.store(b"data", "../../../etc/passwd", "text/plain")
        assert False
    except ValueError as e:
        assert "traversal" in str(e).lower()

def test_multipart_parse():
    boundary = "----WebKitFormBoundary"
    body = (f"--{boundary}\r\n"
            f'Content-Disposition: form-data; name="file"; filename="test.txt"\r\n'
            f"Content-Type: text/plain\r\n\r\n"
            f"hello world\r\n"
            f"--{boundary}--\r\n").encode()
    parts = parse_multipart(body, boundary)
    assert len(parts) == 1
    assert parts[0]["filename"] == "test.txt"
    assert b"hello world" in parts[0]["content"]
