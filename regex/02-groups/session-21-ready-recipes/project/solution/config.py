"""خواندن فایل تنظیمات ساده."""

import re

LINE = re.compile(r"^([A-Za-z_]\w*)\s*=\s*(.*)$")
COMMENT = re.compile(r"\s*#.*$")
KEY = re.compile(r"^[A-Za-z_]\w*$")


def parse_config(text):
    config = {}
    invalid = []
    for raw in re.split(r"\r?\n", str(text or "")):
        line = COMMENT.sub("", raw).strip()
        if line == "":
            continue
        m = LINE.search(line)
        if not m:
            invalid.append(raw)
            continue
        config[m.group(1)] = m.group(2).strip()
    return {"config": config, "invalid": invalid}


def serialize_config(config):
    if not isinstance(config, dict):
        return ""
    lines = [f"{key} = {value}" for key, value in config.items() if KEY.search(str(key))]
    return "\n".join(lines)


def get_value(text, key, fallback=None):
    config = parse_config(text)["config"]
    return config.get(key, fallback)
