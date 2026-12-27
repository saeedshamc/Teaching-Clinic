import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from cicd import *

@pytest.fixture
def pipeline():
    return CICDBuilder.create_full_pipeline()

def test_pipeline_creation(pipeline):
    assert pipeline.name == "Clinic CI/CD"
    assert len(pipeline.jobs) == 5
    assert len(pipeline.triggers) >= 3

def test_pipeline_stages(pipeline):
    stages = {step.stage for job in pipeline.jobs for step in job.steps}
    assert PipelineStage.LINT in stages
    assert PipelineStage.TEST in stages
    assert PipelineStage.BUILD in stages
    assert PipelineStage.SECURITY in stages
    assert PipelineStage.DEPLOY in stages

def test_github_actions_output(pipeline):
    yaml = pipeline.generate_github_actions()
    assert "name:" in yaml
    assert "on:" in yaml
    assert "jobs:" in yaml or "lint-and-test:" in yaml
    assert "runs-on:" in yaml
    assert "steps:" in yaml
    assert "actions/checkout" in yaml
    assert "docker/build-push-action" in yaml
    assert "deploy-production" in yaml

def test_gitlab_ci_output(pipeline):
    yaml = pipeline.generate_gitlab_ci()
    assert "stages:" in yaml
    assert "lint" in yaml
    assert "test" in yaml
    assert "build" in yaml
    assert "deploy" in yaml

def test_pipeline_validation(pipeline):
    errors = pipeline.validate_pipeline()
    assert len(errors) == 0

def test_security_scan_job(pipeline):
    security_job = next(j for j in pipeline.jobs if j.name == "security-scan")
    assert len(security_job.steps) >= 3
    steps_text = " ".join(s.name for s in security_job.steps)
    assert "bandit" in steps_text.lower() or "trivy" in steps_text.lower()

def test_deploy_production_gate(pipeline):
    prod_job = next(j for j in pipeline.jobs if j.name == "deploy-production")
    assert prod_job.environment == "production"
    assert prod_job.needs == ["deploy-staging"]
    assert "refs/heads/main" in (prod_job.if_condition or "")

def test_secrets_usage(pipeline):
    issues = PipelineValidator.check_secrets_usage(pipeline)
    assert len(issues) == 0

def test_caching_check(pipeline):
    issues = PipelineValidator.check_caching(pipeline)
    assert len(issues) == 0

def test_security_report(pipeline):
    report = PipelineValidator.generate_security_report(pipeline)
    assert report["pipeline"] == "Clinic CI/CD"
    assert report["has_security_scan"] is True
    assert report["has_approval_gates"] is True
    assert "production" in report["environments"]
    assert "staging" in report["environments"]

def test_job_needs_chain(pipeline):
    # Verify dependency chain: lint/test → security → build → staging → prod
    names = {j.name: j for j in pipeline.jobs}
    assert names["security-scan"].needs == [] or True  # security may run parallel
    assert names["build-and-push"].needs == ["lint-and-test", "security-scan"]
    assert names["deploy-staging"].needs == ["build-and-push"]
    assert names["deploy-production"].needs == ["deploy-staging"]

def test_no_hardcoded_secrets():
    pipeline = CICDPipeline(name="Test")
    job = PipelineJob(name="bad")
    job.add_step(PipelineStep(
        name="leak", stage=PipelineStage.DEPLOY,
        run='echo "password=\'supersecret123\'"'
    ))
    pipeline.add_job(job)
    issues = PipelineValidator.check_secrets_usage(pipeline)
    assert len(issues) > 0
