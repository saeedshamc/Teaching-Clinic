"""پروژهٔ ۰۶: مسیریاب وب با پارامتر، پارامتر اختیاری و wildcard."""

import re
from urllib.parse import unquote

PARAM = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")
SEGMENT = re.compile(r"^[A-Za-z0-9._~-]+$")


def compile_route(path):
    raw = str(path)
    if not raw.startswith("/"):
        raise SyntaxError(f"route must start with /: {raw}")
    if raw == "/":
        return {"regex": re.compile(r"^/$"), "names": [], "path": raw}
    names = []
    seen = set()
    parts = raw[1:].split("/")
    pattern = "^"

    for part in parts:
        if part.startswith(":"):
            name = part[1:]
            optional = False
            if name.endswith("?"):
                name = name[:-1]
                optional = True
            if not PARAM.match(name):
                raise SyntaxError(f"bad param: {part}")
            if name in seen:
                raise SyntaxError(f"duplicate param: {name}")
            seen.add(name)
            names.append(name)
            pattern += r"(?:/([^/]+))?" if optional else r"/([^/]+)"
        elif part.startswith("*"):
            name = part[1:]
            if not PARAM.match(name):
                raise SyntaxError(f"bad wildcard: {part}")
            if name in seen:
                raise SyntaxError(f"duplicate param: {name}")
            seen.add(name)
            names.append(name)
            pattern += r"/(.*)"
        else:
            if not SEGMENT.match(part):
                raise SyntaxError(f"bad segment: {part}")
            pattern += "/" + re.escape(part)

    pattern += "$"
    return {"regex": re.compile(pattern), "names": names, "path": raw}


def match_route(route, path):
    found = route["regex"].match(str(path))
    if not found:
        return None
    params = {}
    for index, name in enumerate(route["names"]):
        value = found.group(index + 1)
        if value is not None:
            params[name] = unquote(value)
    return params


class Router:
    def __init__(self):
        self.routes = []

    def add(self, path, handler):
        route = compile_route(path)
        route["handler"] = handler
        self.routes.append(route)
        return self

    def handle(self, path):
        for route in self.routes:
            params = match_route(route, path)
            if params is not None:
                return {"handler": route["handler"], "params": params}
        return None


if __name__ == "__main__":
    router = Router()
    router.add("/users/:id", lambda ctx: f"user {ctx['params']['id']}")
    router.add("/files/*path", lambda ctx: f"file {ctx['params']['path']}")
    router.add("/posts/:year/:month?", lambda ctx: f"posts {ctx['params']['year']} {ctx['params'].get('month', 'all')}")

    for path in ["/users/42", "/users/ali%20reza", "/files/a/b/c.txt", "/posts/2024", "/posts/2024/05", "/users/42/extra", "/nope"]:
        hit = router.handle(path)
        if hit:
            print(f"{path} \u2192 {hit['handler'](hit)} {hit['params']}")
        else:
            print(f"{path} \u2192 404")
    try:
        compile_route("/items/:id/:id")
    except SyntaxError as err:
        print(f"error \u2192 {err}")
