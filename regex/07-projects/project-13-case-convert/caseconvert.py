"""پروژهٔ ۱۳: تبدیل نام‌گذاری کد بین camel، snake، kebab، constant و Pascal."""

import re


def split_words(text):
    value = str(text)
    value = re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", value)
    value = re.sub(r"([A-Z]+)([A-Z][a-z])", r"\1 \2", value)
    value = re.sub(r"[_\-. \t\r\n]+", " ", value)
    return [word.lower() for word in value.strip().split(" ") if word]


def _capitalize(word):
    return word[:1].upper() + word[1:]


def to_camel(text):
    return "".join(word if index == 0 else _capitalize(word) for index, word in enumerate(split_words(text)))


def to_pascal(text):
    return "".join(_capitalize(word) for word in split_words(text))


def to_snake(text):
    return "_".join(split_words(text))


def to_kebab(text):
    return "-".join(split_words(text))


def to_constant(text):
    return "_".join(split_words(text)).upper()


STYLES = {
    "camel": to_camel,
    "pascal": to_pascal,
    "snake": to_snake,
    "kebab": to_kebab,
    "constant": to_constant,
}


def convert(text, style):
    fn = STYLES.get(str(style).lower())
    if not fn:
        raise ValueError(f"unknown style: {style}")
    return fn(text)


if __name__ == "__main__":
    samples = ["userName", "HTTPServer", "userID", "parse_html5_document", "background-color", "API_KEY", "  my  mixed-Name "]
    for sample in samples:
        print(f"{sample!r} \u2192 {split_words(sample)!r}")
    print("--- styles ---")
    name = "getHTTPResponseCode"
    for style in ["camel", "pascal", "snake", "kebab", "constant"]:
        print(f"{style}: {convert(name, style)}")
    try:
        convert("x", "title")
    except ValueError as err:
        print(f"error \u2192 {err}")
