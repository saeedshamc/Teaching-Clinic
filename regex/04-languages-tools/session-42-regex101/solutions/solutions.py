"""پاسخ تمرین‌های جلسهٔ ۴۲."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from explain import explain, flavor_support, summary  # noqa: E402


def features(pattern):
    return sorted({token["type"] for token in explain(pattern)})


def support_table(patterns):
    return {name: flavor_support(pattern)["python"] for name, pattern in patterns.items()}
