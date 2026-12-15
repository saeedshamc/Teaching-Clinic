"""پروژهٔ ۱۷: مقایسهٔ خط‌به‌خط با LCS و خروجی unified."""

import re


def split_lines(text):
    raw = re.sub(r"\r\n?", "\n", str(text)).split("\n")
    if raw and raw[-1] == "":
        raw.pop()
    return raw


def diff_ops(a_text, b_text):
    a = split_lines(a_text)
    b = split_lines(b_text)
    rows = len(a)
    cols = len(b)
    table = [[0] * (cols + 1) for _ in range(rows + 1)]

    for i in range(rows - 1, -1, -1):
        for j in range(cols - 1, -1, -1):
            if a[i] == b[j]:
                table[i][j] = table[i + 1][j + 1] + 1
            else:
                table[i][j] = max(table[i + 1][j], table[i][j + 1])

    ops = []
    i = 0
    j = 0
    while i < rows and j < cols:
        if a[i] == b[j]:
            ops.append({"type": "equal", "line": a[i], "aLine": i + 1, "bLine": j + 1})
            i += 1
            j += 1
        elif table[i + 1][j] >= table[i][j + 1]:
            ops.append({"type": "del", "line": a[i], "aLine": i + 1, "bLine": None})
            i += 1
        else:
            ops.append({"type": "add", "line": b[j], "aLine": None, "bLine": j + 1})
            j += 1
    while i < rows:
        ops.append({"type": "del", "line": a[i], "aLine": i + 1, "bLine": None})
        i += 1
    while j < cols:
        ops.append({"type": "add", "line": b[j], "aLine": None, "bLine": j + 1})
        j += 1
    return ops


def _range(start, count):
    if count == 0:
        return f"{start},0"
    return f"{start}" if count == 1 else f"{start},{count}"


def unified(a_text, b_text, context=1, from_name="a", to_name="b"):
    ops = diff_ops(a_text, b_text)
    changed = [index for index, op in enumerate(ops) if op["type"] != "equal"]

    prefix_old = []
    prefix_new = []
    old_before = 0
    new_before = 0
    for index, op in enumerate(ops):
        prefix_old.append(old_before)
        prefix_new.append(new_before)
        if op["type"] in ("equal", "del"):
            old_before += 1
        if op["type"] in ("equal", "add"):
            new_before += 1

    regions = []
    for index in changed:
        start = max(0, index - context)
        end = min(len(ops) - 1, index + context)
        if regions and start <= regions[-1]["end"] + 1:
            regions[-1]["end"] = max(regions[-1]["end"], end)
        else:
            regions.append({"start": start, "end": end})

    if not regions:
        return ""

    out = [f"--- {from_name}", f"+++ {to_name}"]
    for region in regions:
        chunk = ops[region["start"] : region["end"] + 1]
        old_count = sum(1 for op in chunk if op["type"] != "add")
        new_count = sum(1 for op in chunk if op["type"] != "del")
        old_start = prefix_old[region["start"]] + 1
        new_start = prefix_new[region["start"]] + 1
        out.append(f"@@ -{_range(old_start, old_count)} +{_range(new_start, new_count)} @@")
        for op in chunk:
            mark = " " if op["type"] == "equal" else "-" if op["type"] == "del" else "+"
            out.append(f"{mark}{op['line']}")
    return "\n".join(out)


if __name__ == "__main__":
    before = "\n".join(["alpha", "beta", "gamma", "delta", "epsilon", "zeta"])
    after = "\n".join(["alpha", "BETA", "gamma", "delta", "epsilon", "zeta", "eta"])

    print("--- ops ---")
    for op in diff_ops(before, after):
        print(f"{op['type']:<5} {op['line']}")
    print("--- unified ---")
    print(unified(before, after, from_name="old.txt", to_name="new.txt"))
    print("--- same ---")
    print(repr(unified(before, before)))
