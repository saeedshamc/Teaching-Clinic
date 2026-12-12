"""خروجی واقعی جلسهٔ ۴۶."""

from urllib.parse import urlsplit

from url_parse import extract, is_relative, is_valid, normalize, parse, strip_tracking

print("=== جلسهٔ ۴۶: URL ===")
for value in ["https://Ex.COM:443/p?q=1#f", "http://a.io/x?y=1#z", "ftp://a.com", "https://a.com:123456"]:
    print(f"{value:<32} valid={is_valid(value)}")
print("")
print(f"parse → {parse('https://Ex.COM:8443/p?q=1#f')}")
print(f"extract → {extract('به https://a.com/x و http://b.io مراجعه کن')}")
print(f"strip_tracking → {strip_tracking('https://a.com/x?utm_source=t&id=7')!r}")
print(f"normalize → {normalize('HTTPS://A.com:443/x')!r}")
print(f"is_relative('/x') → {is_relative('/x')}")
print("")
print("=== مقایسه با urllib ===")
parts = urlsplit("https://Ex.COM:8443/p?q=1#f")
print(f"urlsplit → hostname={parts.hostname} port={parts.port} path={parts.path} query={parts.query}")
