import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from budget import *

def test_budget_metric():
    metric = BudgetMetric(name="LCP", limit=2500, unit="ms", current=2000)
    assert metric.status == "ok"
    assert metric.usage_pct == 80.0
    assert metric.remaining == 500

def test_budget_metric_warning():
    metric = BudgetMetric(name="LCP", limit=2500, unit="ms", current=2200, warning_threshold=80)
    assert metric.status == "warning"
    assert metric.usage_pct == 88.0

def test_budget_metric_exceeded():
    metric = BudgetMetric(name="LCP", limit=2500, unit="ms", current=3000)
    assert metric.status == "exceeded"
    assert metric.remaining == -500

def test_performance_budget():
    budget = PerformanceBudget(name="test")
    budget.add_metric("LCP", 2500, "ms")
    budget.add_metric("CLS", 0.1, "")
    budget.update_metric("LCP", 1800)
    budget.update_metric("CLS", 0.05)
    
    assert budget.all_passing is True
    assert budget.has_warnings is False
    assert len(budget.failed_metrics) == 0

def test_performance_budget_exceeded():
    budget = PerformanceBudget(name="test")
    budget.add_metric("LCP", 2500, "ms")
    budget.update_metric("LCP", 3000)
    
    assert budget.all_passing is False
    assert len(budget.failed_metrics) == 1
    assert budget.failed_metrics[0].name == "LCP"

def test_create_default_budget():
    budget = BudgetChecker.create_default_budget()
    assert budget.name == "default"
    assert len(budget.metrics) > 0
    assert any(m.name == "LCP" for m in budget.metrics)
    assert any(m.name == "JS Bundle" for m in budget.metrics)

def test_check_lighthouse_scores():
    scores = {
        "performance": 0.95,
        "accessibility": 0.85,
        "best-practices": 0.90,
        "seo": 0.92,
    }
    budget = PerformanceBudget(name="test")
    issues = BudgetChecker.check_lighthouse_scores(scores, budget)
    assert len(issues) > 0
    assert any("Accessibility" in i["issue"] for i in issues)

def test_generate_ci_check_script():
    script = BudgetChecker.generate_ci_check_script()
    assert "lighthouse" in script.lower()
    assert "budget" in script.lower()
    assert "check-bundle-size" in script

def test_generate_bundle_size_check():
    script = BudgetChecker.generate_bundle_size_check()
    assert "BUDGETS" in script
    assert "js" in script
    assert "css" in script
    assert "checkBundleSize" in script

def test_generate_cwv_budget_check():
    script = BudgetChecker.generate_cwv_budget_check()
    assert "CWV_BUDGETS" in script
    assert "LCP" in script
    assert "largest-contentful-paint" in script

def test_generate_performance_budget_json():
    json_str = BudgetChecker.generate_performance_budget_json()
    data = json.loads(json_str)
    assert "name" in data
    assert "budgets" in data
    assert len(data["budgets"]) > 0
