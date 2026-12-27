import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from deploy import *

@pytest.fixture
def prod_env():
    return DeploymentEnv(
        name="clinic-prod", domain="clinic.example.com",
        environment="production", debug=False, replicas=2,
        resources={"cpu": "2", "memory": "1G"}
    )

def test_deployment_env(prod_env):
    data = prod_env.to_dict()
    assert data["name"] == "clinic-prod"
    assert data["environment"] == "production"
    assert data["debug"] is False

def test_docker_compose_production(prod_env):
    compose = DockerComposeGenerator.generate_production_compose(prod_env)
    assert "version:" in compose
    assert "frontend:" in compose
    assert "api:" in compose
    assert "postgres:" in compose
    assert "mongodb:" in compose
    assert "redis:" in compose
    assert "nginx:" in compose
    assert "clinic.example.com" in compose
    assert "replicas: 2" in compose
    assert "healthcheck" in compose
    assert "restart: unless-stopped" in compose

def test_nginx_production_config(prod_env):
    config = NginxConfigGenerator.generate_production_config(prod_env)
    assert "worker_processes" in config
    assert "ssl_certificate" in config
    assert "Strict-Transport-Security" in config
    assert "Content-Security-Policy" in config
    assert "clinic.example.com" in config
    assert "limit_req_zone" in config
    assert "gzip" in config
    assert "proxy_pass" in config
    assert "health" in config

def test_deploy_script(prod_env):
    script = DeploymentScripts.generate_deploy_script(prod_env)
    assert "deploy" in script.lower()
    assert "docker compose" in script
    assert "migrate" in script
    assert "collectstatic" in script
    assert "health" in script.lower()
    assert "clinic.example.com" in script

def test_backup_script():
    script = DeploymentScripts.generate_backup_script()
    assert "pg_dump" in script
    assert "mongodump" in script
    assert "redis-cli" in script
    assert "tar" in script
    assert "RETENTION_DAYS" in script

def test_ssl_renewal_script():
    script = DeploymentScripts.generate_ssl_renewal_script()
    assert "certbot" in script
    assert "nginx" in script
    assert "reload" in script

def test_systemd_compose_service():
    service = SystemdServiceGenerator.generate_compose_service("clinic.example.com")
    assert "[Unit]" in service
    assert "[Service]" in service
    assert "[Install]" in service
    assert "docker compose" in service
    assert "WantedBy=multi-user.target" in service

def test_systemd_backup_timer():
    service = SystemdServiceGenerator.generate_backup_timer()
    assert "[Service]" in service
    assert "backup.sh" in service
    
    timer = SystemdServiceGenerator.generate_backup_timer_unit()
    assert "[Timer]" in service or "[Timer]" in timer
    assert "OnCalendar" in timer
    assert "timers.target" in timer

def test_prometheus_config():
    config = MonitoringConfig.generate_prometheus_config("clinic.example.com")
    assert "scrape_configs" in config
    assert "clinic-api" in config
    assert "postgres" in config
    assert "redis" in config
    assert "nginx" in config
    assert "alerting" in config

def test_health_check_config():
    hc = ServiceHealth(service="api", endpoint=":8000/health/", interval="30s")
    compose = hc.to_docker_compose()
    assert "healthcheck" in compose
    assert "interval" in compose
    assert "curl" in compose

def test_dev_vs_prod_compose(prod_env):
    dev_env = DeploymentEnv(name="clinic-dev", domain="dev.clinic.com",
                           environment="development", debug=True, replicas=1)
    prod = DockerComposeGenerator.generate_production_compose(prod_env)
    dev = DockerComposeGenerator.generate_production_compose(dev_env)
    
    assert "replicas: 2" in prod
    assert "replicas: 1" in dev
    assert "DEBUG=false" in prod
    assert "DEBUG=true" in dev
