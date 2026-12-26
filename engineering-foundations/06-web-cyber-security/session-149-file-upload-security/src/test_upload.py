import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from upload_lab import *

def test_file_type_detection():
    assert FileValidator.get_file_type("image.jpg") == FileType.IMAGE
    assert FileValidator.get_file_type("doc.pdf") == FileType.DOCUMENT
    assert FileValidator.get_file_type("malware.exe") == FileType.EXECUTABLE
    assert FileValidator.get_file_type("script.js") == FileType.SCRIPT
    assert FileValidator.get_file_type("archive.zip") == FileType.ARCHIVE

def test_extension_check():
    allowed = ['.jpg', '.png', '.pdf']
    assert FileValidator.check_extension("photo.jpg", allowed)
    assert not FileValidator.check_extension("virus.exe", allowed)
    assert FileValidator.check_extension("document.PDF", allowed)

def test_magic_bytes():
    png_content = b'\x89\x50\x4e\x47\x0d\x0a\x1a\x0a' + b'fake png data'
    assert FileValidator.check_magic_bytes(png_content, 'image/png')
    assert not FileValidator.check_magic_bytes(png_content, 'image/jpeg')

def test_executable_detection():
    exe_content = b'MZ' + b'\x00' * 100
    assert FileValidator.check_executable(exe_content)
    elf_content = b'\x7fELF' + b'\x00' * 100
    assert FileValidator.check_executable(elf_content)
    assert not FileValidator.check_executable(b'Hello World')

def test_filename_sanitization():
    assert FileValidator.sanitize_filename("../../../etc/passwd") == "passwd"
    assert FileValidator.sanitize_filename("file name with spaces.txt") == "file_name_with_spaces.txt"
    assert FileValidator.sanitize_filename("file<script>.txt") == "file_script_.txt"

def test_safe_filename():
    name1 = FileValidator.generate_safe_filename("test.jpg")
    name2 = FileValidator.generate_safe_filename("test.jpg")
    assert name1 == name2
    assert "_" in name1

def test_upload_validation():
    policy = UploadPolicy(
        allowed_types=["image", "document"],
        max_size_mb=5,
        allowed_extensions=['.jpg', '.png', '.pdf'],
    )
    mgr = UploadManager(policy)
    content = b'\x89\x50\x4e\x47' + b'\x00' * 1000
    ok, reason = mgr.validate_upload("photo.jpg", content, "image/png")
    assert ok
    big_content = b'x' * (6 * 1024 * 1024)
    ok, reason = mgr.validate_upload("big.jpg", big_content)
    assert not ok and "large" in reason.lower()
    ok, reason = mgr.validate_upload("virus.exe", b'MZ' + b'\x00' * 100)
    assert not ok
    ok, reason = mgr.validate_upload("script.py", b'print("hi")')
    assert not ok

def test_process_upload():
    policy = UploadPolicy(allowed_types=["image"], max_size_mb=10)
    mgr = UploadManager(policy)
    result = mgr.process_upload("test.jpg", b'\x89\x50\x4e\x47' + b'\x00' * 100)
    assert result["success"]
    assert result["filename"] != "test.jpg"
    assert result["stored_outside_webroot"] == True

def test_detect_vulnerabilities():
    vuln_code = '''
    def upload_file():
        file = request.files['file']
        file.save('uploads/' + file.filename)
    '''
    issues = detect_upload_vulnerabilities(vuln_code)
    assert len(issues) > 0
