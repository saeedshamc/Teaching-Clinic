from flask import Flask, request, jsonify, make_response
import hashlib, json, time

app = Flask(__name__)

DATA = {"message": "hello", "version": 1, "updated": int(time.time())}

@app.route("/cached")
def cached():
    """Cacheable endpoint — ETag + Cache-Control."""
    body = json.dumps(DATA, sort_keys=True)
    etag = hashlib.md5(body.encode()).hexdigest()
    if request.headers.get("If-None-Match", "").strip('"') == etag:
        return "", 304
    resp = make_response(body)
    resp.headers["ETag"] = f'"{etag}"'
    resp.headers["Cache-Control"] = "public, max-age=60"
    resp.headers["Content-Type"] = "application/json"
    return resp

@app.route("/no-cache")
def no_cache():
    """Always fresh — no-store."""
    resp = make_response(jsonify({"ts": int(time.time())}))
    resp.headers["Cache-Control"] = "no-store"
    return resp

@app.route("/negotiated")
def negotiated():
    """Content negotiation — JSON or XML based on Accept header."""
    accept = request.headers.get("Accept", "")
    if "application/xml" in accept or "text/xml" in accept:
        xml = '<?xml version="1.0"?><data><message>hello</message><version>1</version></data>'
        resp = make_response(xml)
        resp.headers["Content-Type"] = "application/xml"
        return resp
    # default JSON
    return jsonify(DATA)

@app.route("/last-modified")
def last_modified():
    """Last-Modified based caching."""
    import email.utils
    last_mod = email.utils.formatdate(DATA["updated"], usegmt=True)
    if request.headers.get("If-Modified-Since") == last_mod:
        return "", 304
    resp = make_response(jsonify(DATA))
    resp.headers["Last-Modified"] = last_mod
    resp.headers["Cache-Control"] = "public, max-age=0, must-revalidate"
    return resp
