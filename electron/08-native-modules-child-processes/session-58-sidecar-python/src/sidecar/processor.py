#!/usr/bin/env python3
"""Sidecar processor: reads JSON lines from stdin, writes JSON lines to stdout.

Protocol: one JSON object per line (NDJSON).
Every non-empty stdout line must be a JSON object — logs go to stderr.
"""
import sys
import json


def log(msg):
    print(f"[python] {msg}", file=sys.stderr, flush=True)


def process_record(rec):
    """Compute stats for one record: {value: number, tag?: string}."""
    if not isinstance(rec, dict) or "value" not in rec:
        return {"ok": False, "error": "record must be an object with 'value'"}
    try:
        v = float(rec["value"])
    except (TypeError, ValueError):
        return {"ok": False, "error": "value must be numeric"}
    out = {
        "ok": True,
        "value": v,
        "square": v * v,
        "double": v * 2,
        "is_positive": v > 0,
    }
    if "tag" in rec:
        out["tag"] = str(rec["tag"])
    return out


def main():
    log("sidecar started, waiting for JSON lines on stdin")
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            rec = json.loads(line)
        except json.JSONDecodeError as e:
            print(json.dumps({"ok": False, "error": f"invalid JSON: {e}"}), flush=True)
            continue
        result = process_record(rec)
        # Echo the request id back so Node can correlate async responses.
        if isinstance(rec, dict) and "id" in rec:
            result["id"] = rec["id"]
        print(json.dumps(result), flush=True)
    log("stdin closed, exiting")


if __name__ == "__main__":
    main()
