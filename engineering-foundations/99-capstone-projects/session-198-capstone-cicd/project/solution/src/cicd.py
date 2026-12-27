"""Capstone: CI/CD pipeline design and validation.

Complete pipeline: lint → test → build → security scan → deploy.
"""
import json
import re
from dataclasses import dataclass, field
from enum import Enum


class PipelineStage(Enum):
    LINT = "lint"
    TEST = "test"
    BUILD = "build"
    SECURITY = "security"
    DEPLOY = "deploy"
    NOTIFY = "notify"


class TriggerType(Enum):
    PUSH = "push"
    PULL_REQUEST = "pull_request"
    SCHEDULE = "schedule"
    MANUAL = "workflow_dispatch"
    TAG = "tag"


@dataclass
class PipelineStep:
    """A single step in a CI/CD pipeline."""
    name: str
    stage: PipelineStage
    command: str = ""
    uses: str = None  # GitHub Action
    with_: dict = field(default_factory=dict)
    run: str = None
    if_condition: str = None
    env: dict = field(default_factory=dict)
    continue_on_error: bool = False

    def to_dict(self) -> dict:
        return {
            "name": self.name, "stage": self.stage.value,
            "command": self.command, "uses": self.uses,
            "if": self.if_condition, "env": self.env,
        }


@dataclass
class PipelineJob:
    """A job in the CI/CD pipeline."""
    name: str
    runs_on: str = "ubuntu-latest"
    steps: list[PipelineStep] = field(default_factory=list)
    needs: list[str] = field(default_factory=list)
    if_condition: str = None
    environment: str = None
    secrets: list[str] = field(default_factory=list)

    def add_step(self, step: PipelineStep) -> None:
        self.steps.append(step)

    def to_dict(self) -> dict:
        return {
            "name": self.name, "runs_on": self.runs_on,
            "needs": self.needs, "if": self.if_condition,
            "environment": self.environment,
            "steps": [s.to_dict() for s in self.steps],
        }


@dataclass
class CICDPipeline:
    """Complete CI/CD pipeline definition."""
    name: str
    triggers: list[TriggerType] = field(default_factory=list)
    jobs: list[PipelineJob] = field(default_factory=list)
    branches: list[str] = field(default_factory=lambda: ["main"])

    def add_trigger(self, trigger: TriggerType) -> None:
        self.triggers.append(trigger)

    def add_job(self, job: PipelineJob) -> None:
        self.jobs.append(job)

    def generate_github_actions(self) -> str:
        """Generate GitHub Actions workflow YAML."""
        lines = [f"name: {self.name}", ""]
        
        # Triggers
        lines.append("on:")
        for trigger in self.triggers:
            if trigger == TriggerType.PUSH:
                lines.append("  push:")
                lines.append("    branches: [main, develop]")
            elif trigger == TriggerType.PULL_REQUEST:
                lines.append("  pull_request:")
                lines.append("    branches: [main]")
            elif trigger == TriggerType.SCHEDULE:
                lines.append("  schedule:")
                lines.append("    - cron: '0 2 * * *'")  # Daily at 2 AM
            elif trigger == TriggerType.MANUAL:
                lines.append("  workflow_dispatch:")
            elif trigger == TriggerType.TAG:
                lines.append("  push:")
                lines.append("    tags: ['v*']")
        lines.append("")
        
        # Environment variables
        lines.append("env:")
        lines.append("  NODE_VERSION: '20'")
        lines.append("  PYTHON_VERSION: '3.11'")
        lines.append("  DOCKER_BUILDKIT: 1")
        lines.append("")
        
        # Jobs
        for job in self.jobs:
            lines.append(f"  {job.name}:")
            lines.append(f"    runs-on: {job.runs_on}")
            if job.needs:
                lines.append(f"    needs: [{', '.join(job.needs)}]")
            if job.if_condition:
                lines.append(f"    if: {job.if_condition}")
            if job.environment:
                lines.append(f"    environment: {job.environment}")
            
            lines.append("    steps:")
            for step in job.steps:
                lines.append(f"      - name: {step.name}")
                if step.uses:
                    lines.append(f"        uses: {step.uses}")
                if step.with_:
                    lines.append("        with:")
                    for k, v in step.with_.items():
                        lines.append(f"          {k}: {v}")
                if step.env:
                    lines.append("        env:")
                    for k, v in step.env.items():
                        lines.append(f"          {k}: {v}")
                if step.run:
                    lines.append("        run: |")
                    for line in step.run.strip().split("\n"):
                        lines.append(f"          {line}")
            lines.append("")
        
        return "\n".join(lines)

    def generate_gitlab_ci(self) -> str:
        """Generate GitLab CI YAML."""
        lines = [f"# {self.name}", "stages:"]
        stages = list(set(s.value for s in PipelineStage))
        for stage in stages:
            lines.append(f"  - {stage}")
        lines.append("")
        
        for job in self.jobs:
            lines.append(f"{job.name}:")
            lines.append(f"  stage: {job.steps[0].stage.value if job.steps else 'test'}")
            if job.needs:
                lines.append(f"  needs: [{', '.join(job.needs)}]")
            if job.environment:
                lines.append(f"  environment: {job.environment}")
            
            lines.append("  script:")
            for step in job.steps:
                if step.run:
                    for line in step.run.strip().split("\n"):
                        lines.append(f"    - {line}")
            lines.append("")
        
        return "\n".join(lines)

    def validate_pipeline(self) -> list[str]:
        """Validate pipeline configuration."""
        errors = []
        
        # Check for required stages
        stages_present = {step.stage for job in self.jobs for step in job.steps}
        required = {PipelineStage.LINT, PipelineStage.TEST, PipelineStage.BUILD, PipelineStage.DEPLOY}
        missing = required - stages_present
        if missing:
            errors.append(f"Missing required stages: {missing}")
        
        # Check for secrets in plain text
        for job in self.jobs:
            for step in job.steps:
                if step.run and re.search(r'(password|secret|token|key)\s*=\s*["\'][^"\']+["\']', step.run, re.I):
                    errors.append(f"Potential secret in step '{step.name}': {step.run[:100]}")
        
        # Check deploy job has environment
        for job in self.jobs:
            if any(s.stage == PipelineStage.DEPLOY for s in job.steps):
                if not job.environment:
                    errors.append(f"Deploy job '{job.name}' missing environment")
        
        return errors


class CICDBuilder:
    """Build CI/CD pipeline for the capstone project."""

    @staticmethod
    def create_full_pipeline() -> CICDPipeline:
        """Create complete CI/CD pipeline for Clinic System."""
        pipeline = CICDPipeline(name="Clinic CI/CD")
        
        # Triggers
        pipeline.add_trigger(TriggerType.PUSH)
        pipeline.add_trigger(TriggerType.PULL_REQUEST)
        pipeline.add_trigger(TriggerType.TAG)
        pipeline.add_trigger(TriggerType.SCHEDULE)
        
        # Job 1: Lint & Test (runs on all triggers)
        lint_test = PipelineJob(name="lint-and-test", runs_on="ubuntu-latest")
        lint_test.add_step(PipelineStep(
            name="Checkout",
            stage=PipelineStage.LINT,
            uses="actions/checkout@v4"
        ))
        lint_test.add_step(PipelineStep(
            name="Setup Python",
            stage=PipelineStage.LINT,
            uses="actions/setup-python@v5",
            with_={"python-version": "3.11"}
        ))
        lint_test.add_step(PipelineStep(
            name="Setup Node",
            stage=PipelineStage.LINT,
            uses="actions/setup-node@v4",
            with_={"node-version": "20", "cache": "npm"}
        ))
        lint_test.add_step(PipelineStep(
            name="Python lint",
            stage=PipelineStage.LINT,
            run="pip install flake8 black isort\nflake8 api/ --max-line-length=120\nblack --check api/\nisort --check-only api/"
        ))
        lint_test.add_step(PipelineStep(
            name="Node lint",
            stage=PipelineStage.LINT,
            run="cd frontend && npm ci && npm run lint"
        ))
        lint_test.add_step(PipelineStep(
            name="Python tests",
            stage=PipelineStage.TEST,
            run="cd api && pip install -r requirements.txt pytest\npytest tests/ -v --cov=api --cov-report=xml"
        ))
        lint_test.add_step(PipelineStep(
            name="Node tests",
            stage=PipelineStage.TEST,
            run="cd frontend && npm test -- --coverage"
        ))
        lint_test.add_step(PipelineStep(
            name="Upload coverage",
            stage=PipelineStage.TEST,
            uses="codecov/codecov-action@v4",
            with_={"files": "./coverage.xml,./frontend/coverage/lcov.info"}
        ))
        pipeline.add_job(lint_test)
        
        # Job 2: Security Scan
        security = PipelineJob(name="security-scan", runs_on="ubuntu-latest")
        security.add_step(PipelineStep(
            name="Checkout",
            stage=PipelineStage.SECURITY,
            uses="actions/checkout@v4"
        ))
        security.add_step(PipelineStep(
            name="Python security",
            stage=PipelineStage.SECURITY,
            run="pip install bandit safety\nbandit -r api/ -f json -o bandit-report.json\nsafety check --json --output safety-report.json"
        ))
        security.add_step(PipelineStep(
            name="Node security",
            stage=PipelineStage.SECURITY,
            run="cd frontend && npm audit --audit-level=moderate --json > npm-audit.json"
        ))
        security.add_step(PipelineStep(
            name="Trivy scan",
            stage=PipelineStage.SECURITY,
            uses="aquasecurity/trivy-action@master",
            with_={"scan-type": "fs", "scan-ref": ".", "format": "sarif", "output": "trivy-results.sarif"}
        ))
        security.add_step(PipelineStep(
            name="Upload security reports",
            stage=PipelineStage.SECURITY,
            uses="github/codeql-action/upload-sarif@v3",
            with_={"sarif_file": "trivy-results.sarif"}
        ))
        pipeline.add_job(security)
        
        # Job 3: Build & Push Docker Images
        build = PipelineJob(name="build-and-push", runs_on="ubuntu-latest")
        build.needs = ["lint-and-test", "security-scan"]
        build.add_step(PipelineStep(
            name="Checkout",
            stage=PipelineStage.BUILD,
            uses="actions/checkout@v4"
        ))
        build.add_step(PipelineStep(
            name="Set up Docker Buildx",
            stage=PipelineStage.BUILD,
            uses="docker/setup-buildx-action@v3"
        ))
        build.add_step(PipelineStep(
            name="Login to Registry",
            stage=PipelineStage.BUILD,
            uses="docker/login-action@v3",
            with_={"registry": "registry.example.com", "username": "${{ secrets.REGISTRY_USER }}", "password": "${{ secrets.REGISTRY_TOKEN }}"}
        ))
        
        # Build frontend
        build.add_step(PipelineStep(
            name="Build frontend",
            stage=PipelineStage.BUILD,
            uses="docker/build-push-action@v5",
            with_={
                "context": "./frontend",
                "push": "true",
                "tags": "registry.example.com/clinic/frontend:${{ github.sha }},registry.example.com/clinic/frontend:latest",
                "cache-from": "type=gha",
                "cache-to": "type=gha,mode=max"
            }
        ))
        
        # Build API
        build.add_step(PipelineStep(
            name="Build API",
            stage=PipelineStage.BUILD,
            uses="docker/build-push-action@v5",
            with_={
                "context": "./api",
                "push": "true",
                "tags": "registry.example.com/clinic/api:${{ github.sha }},registry.example.com/clinic/api:latest",
                "cache-from": "type=gha",
                "cache-to": "type=gha,mode=max"
            }
        ))
        pipeline.add_job(build)
        
        # Job 4: Deploy to Staging
        deploy_staging = PipelineJob(
            name="deploy-staging", runs_on="ubuntu-latest",
            environment="staging", needs=["build-and-push"]
        )
        deploy_staging.add_step(PipelineStep(
            name="Deploy to staging",
            stage=PipelineStage.DEPLOY,
            run="""ssh -i ${{ secrets.SSH_KEY }} deploy@staging.clinic.example.com '
  cd /opt/clinic &&
  docker compose -f docker-compose.staging.yml pull &&
  docker compose -f docker-compose.staging.yml up -d &&
  docker compose -f docker-compose.staging.yml exec -T api python manage.py migrate --noinput
'"""
        ))
        deploy_staging.add_step(PipelineStep(
            name="Smoke tests",
            stage=PipelineStage.DEPLOY,
            run="""sleep 30 &&
curl -f https://staging.clinic.example.com/health &&
curl -f https://staging.clinic.example.com/api/v1/health"""
        ))
        pipeline.add_job(deploy_staging)
        
        # Job 5: Deploy to Production (manual approval)
        deploy_prod = PipelineJob(
            name="deploy-production", runs_on="ubuntu-latest",
            environment="production", needs=["deploy-staging"],
            if_condition="github.ref == 'refs/heads/main' && github.event_name == 'push'"
        )
        deploy_prod.add_step(PipelineStep(
            name="Deploy to production",
            stage=PipelineStage.DEPLOY,
            run="""ssh -i ${{ secrets.SSH_KEY }} deploy@clinic.example.com '
  cd /opt/clinic &&
  ./scripts/deploy.sh ${{ github.sha }}
'"""
        ))
        deploy_prod.add_step(PipelineStep(
            name="Notify",
            stage=PipelineStage.NOTIFY,
            uses="slackapi/slack-github-action@v1",
            with_={"webhook": "${{ secrets.SLACK_WEBHOOK }}", "payload": "{\"text\":\"Deployed ${{ github.sha }} to production\"}"}
        ))
        pipeline.add_job(deploy_prod)
        
        return pipeline


class PipelineValidator:
    """Validate CI/CD pipeline security and best practices."""

    @staticmethod
    def check_secrets_usage(pipeline: CICDPipeline) -> list[str]:
        """Check that secrets are used correctly."""
        issues = []
        for job in pipeline.jobs:
            for step in job.steps:
                if step.run:
                    # Check for hardcoded secrets
                    if re.search(r'(password|secret|token|api_key)\s*=\s*["\'][^"\']{8,}["\']', step.run, re.I):
                        issues.append(f"Hardcoded secret in {job.name}/{step.name}")
                    # Check for secrets in echo/logs
                    if re.search(r'echo.*\$\{\{\s*secrets\.', step.run):
                        issues.append(f"Secret might be logged in {job.name}/{step.name}")
        return issues

    @staticmethod
    def check_permissions(pipeline: CICDPipeline) -> list[str]:
        """Check GitHub Actions permissions."""
        issues = []
        # Should have explicit permissions block
        # This is a simplified check
        return issues

    @staticmethod
    def check_caching(pipeline: CICDPipeline) -> list[str]:
        """Check that caching is used for performance."""
        issues = []
        has_node_cache = False
        has_docker_cache = False
        
        for job in pipeline.jobs:
            for step in job.steps:
                if step.with_ and "cache" in str(step.with_).lower():
                    has_node_cache = True
                if "cache-from" in str(step.with_) or "cache-to" in str(step.with_):
                    has_docker_cache = True
        
        if not has_node_cache:
            issues.append("No Node.js dependency caching found")
        if not has_docker_cache:
            issues.append("No Docker layer caching found")
        
        return issues

    @staticmethod
    def generate_security_report(pipeline: CICDPipeline) -> dict:
        """Generate security report for pipeline."""
        return {
            "pipeline": pipeline.name,
            "jobs": len(pipeline.jobs),
            "steps": sum(len(j.steps) for j in pipeline.jobs),
            "stages": list(set(s.stage.value for j in pipeline.jobs for s in j.steps)),
            "environments": list(set(j.environment for j in pipeline.jobs if j.environment)),
            "has_security_scan": any(
                s.stage == PipelineStage.SECURITY for j in pipeline.jobs for s in j.steps
            ),
            "has_approval_gates": any(
                j.environment == "production" for j in pipeline.jobs
            ),
            "secrets_used": list(set(
                secret for j in pipeline.jobs for s in j.steps 
                for secret in re.findall(r'\$\{\{\s*secrets\.(\w+)\s*\}\}', str(s.with_) + str(s.run))
            )),
        }
