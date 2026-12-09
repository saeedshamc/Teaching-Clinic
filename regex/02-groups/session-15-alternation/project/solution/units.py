"""نرمال‌ساز واحد اندازه‌گیری با alternation."""

import json
import re

MEASUREMENT = re.compile(r"^(?P<value>\d+(?:\.\d+)?)\s*(?P<unit>km|mi|m|ft)$")

METERS = {"km": 1000, "m": 1, "mi": 1609.344, "ft": 0.3048}


def parse_measurement(value):
    m = MEASUREMENT.search(str(value).strip() if value is not None else "")
    if m is None:
        return None

    number = float(m.group("value"))
    unit = m.group("unit")
    return {"value": number, "unit": unit, "meters": number * METERS[unit]}


def format_meters(meters):
    rounded = round(meters, 1)
    text = str(int(rounded)) if rounded == int(rounded) else str(rounded)
    return f"{text} m"


def sum_measurements(items):
    total = 0.0
    failed = 0
    for item in items:
        parsed = parse_measurement(item)
        if parsed is None:
            failed += 1
            continue
        total += parsed["meters"]
    return {"totalMeters": round(total, 1), "text": format_meters(total), "failed": failed}


if __name__ == "__main__":
    print("=== تبدیل به متر ===")
    for text in ["10km", "3.5mi", "500m"]:
        print(f"{json.dumps(text)} → {format_meters(parse_measurement(text)['meters'])}")

    print("=== واحد نامعتبر ===")
    bad = parse_measurement("10ly")
    print(f"{json.dumps('10ly')} → {'null' if bad is None else json.dumps(bad)}")

    print("=== جمع ===")
    for items in [["1km", "500m"], ["1km", "bad"]]:
        report = sum_measurements(items)
        print(f"{json.dumps(items)} → {report['text']} | نامعتبر: {report['failed']}")
