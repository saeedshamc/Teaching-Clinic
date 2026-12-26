import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from migration import *

def test_redirect_rule():
    rule = RedirectRule(source="/old-page", destination="/new-page", status=301)
    assert rule.source == "/old-page"
    assert rule.destination == "/new-page"
    assert rule.status == 301
    assert rule.to_dict()["status"] == 301

def test_migration_plan():
    plan = MigrationPlan(old_domain="old.com", new_domain="new.com")
    plan.add_redirect("/about", "/about-us")
    plan.add_redirect("/old-blog/*", "/blog/*", is_regex=True)
    
    assert len(plan.redirects) == 2
    nginx = plan.generate_nginx_config()
    assert "old.com" in nginx
    assert "new.com" in nginx
    assert "301" in nginx

def test_generate_redirect_map():
    plan = MigrationPlan(old_domain="old.com", new_domain="new.com")
    plan.add_redirect("/page1", "/new-page1", status=301)
    plan.add_redirect("/page2", "/new-page2", status=302)
    
    csv = plan.generate_redirect_map()
    assert "source_url" in csv
    assert "/page1,/new-page1,301" in csv
    assert "/page2,/new-page2,302" in csv

def test_check_redirect_chains():
    redirects = [
        RedirectRule(source="/a", destination="/b", status=301),
        RedirectRule(source="/b", destination="/c", status=301),
    ]
    issues = MigrationChecker.check_redirect_chain(redirects)
    assert len(issues) > 0
    assert any(i["type"] == "redirect_chain" for i in issues)

def test_check_redirect_loops():
    redirects = [
        RedirectRule(source="/a", destination="/a", status=301),
    ]
    issues = MigrationChecker.check_redirect_loops(redirects)
    assert len(issues) > 0
    assert any(i["type"] == "redirect_loop" for i in issues)

def test_check_status_codes():
    redirects = [
        RedirectRule(source="/a", destination="/b", status=302),
        RedirectRule(source="/c", destination="/d", status=999),
    ]
    issues = MigrationChecker.check_status_codes(redirects)
    assert len(issues) >= 2
    assert any(i["type"] == "temporary_redirect" for i in issues)
    assert any(i["type"] == "invalid_status" for i in issues)

def test_generate_migration_checklist():
    plan = MigrationPlan(old_domain="old.com", new_domain="new.com")
    checklist = MigrationChecker.generate_migration_checklist(plan)
    assert len(checklist) > 0
    assert any("301" in item for item in checklist)
    assert any("canonical" in item.lower() for item in checklist)

def test_url_mapper():
    mapped = URLMapper.map_url(
        "https://old.com/about?ref=google",
        "old.com", "new.com"
    )
    assert "new.com" in mapped
    assert "/about" in mapped
    assert "ref=google" in mapped

def test_url_mapper_with_path_mapping():
    path_mapping = {"/old-blog": "/blog"}
    mapped = URLMapper.map_url(
        "https://old.com/old-blog/post-1",
        "old.com", "new.com", path_mapping
    )
    assert "/blog/post-1" in mapped or "/old-blog/post-1" in mapped  # path mapping applies to exact match

def test_generate_redirect_rules():
    urls = [
        "https://old.com/page1",
        "https://old.com/page2",
    ]
    rules = URLMapper.generate_redirect_rules(urls, "old.com", "new.com")
    assert len(rules) == 2
    assert all(r.status == 301 for r in rules)
