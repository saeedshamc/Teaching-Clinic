"""تست‌های پروژهٔ ۰۶: مسیریاب وب."""

import pytest

from router import Router, compile_route, match_route


def test_static_route():
    route = compile_route("/about")
    assert match_route(route, "/about") == {}
    assert match_route(route, "/about/x") is None


def test_root_only_slash():
    route = compile_route("/")
    assert match_route(route, "/") == {}
    assert match_route(route, "/x") is None


def test_required_param():
    route = compile_route("/users/:id")
    assert match_route(route, "/users/42") == {"id": "42"}
    assert match_route(route, "/users") is None
    assert match_route(route, "/users/42/extra") is None


def test_param_does_not_span_segments():
    route = compile_route("/users/:id")
    assert match_route(route, "/users/a/b") is None


def test_optional_present():
    route = compile_route("/posts/:year/:month?")
    assert match_route(route, "/posts/2024/05") == {"year": "2024", "month": "05"}


def test_optional_absent():
    route = compile_route("/posts/:year/:month?")
    assert match_route(route, "/posts/2024") == {"year": "2024"}


def test_wildcard_nested():
    route = compile_route("/files/*path")
    assert match_route(route, "/files/a/b/c.txt") == {"path": "a/b/c.txt"}


def test_wildcard_empty():
    route = compile_route("/files/*path")
    assert match_route(route, "/files/") == {"path": ""}


def test_param_decoded():
    route = compile_route("/users/:id")
    assert match_route(route, "/users/ali%20reza") == {"id": "ali reza"}


def test_literal_dot():
    route = compile_route("/v1.0/status")
    assert match_route(route, "/v1.0/status") == {}
    assert match_route(route, "/v1x0/status") is None


def test_duplicate_param():
    with pytest.raises(SyntaxError, match="duplicate param: id"):
        compile_route("/items/:id/:id")


def test_bad_param_name():
    with pytest.raises(SyntaxError, match="bad param"):
        compile_route("/items/:1bad")
    with pytest.raises(SyntaxError, match="bad wildcard"):
        compile_route("/items/*")


def test_no_leading_slash():
    with pytest.raises(SyntaxError, match="must start with"):
        compile_route("users/:id")


def test_bad_segment():
    with pytest.raises(SyntaxError, match="bad segment"):
        compile_route("/a b")


def test_router_first_match():
    router = Router()
    router.add("/users/:id", lambda ctx: f"one:{ctx['params']['id']}")
    router.add("/users/me", lambda ctx: "two")
    hit = router.handle("/users/me")
    assert hit["params"] == {"id": "me"}
    assert hit["handler"](hit) == "one:me"


def test_router_unknown():
    router = Router()
    router.add("/about", lambda ctx: "about")
    assert router.handle("/nope") is None
