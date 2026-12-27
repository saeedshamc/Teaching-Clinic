"""Capstone: Server deployment configuration and scripts.

Production deployment: Nginx + Docker Compose + systemd + Let's Encrypt.
"""
import json
import textwrap
from dataclasses import dataclass, field


@dataclass
class ServiceHealth:
    """Health check configuration for a service."""
    service: str
    endpoint: str
    interval: str = "30s"
    timeout: str = "10s"
    retries: int = 3
    start_period: str = "40s"

    def to_docker_compose(self) -> str:
        return f"""    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:{self.endpoint.split(':')[-1]}{self.endpoint.split(':')[0] if ':' in self.endpoint else ''}"]
      interval: {self.interval}
      timeout: {self.timeout}
      retries: {self.retries}
      start_period: {self.start_period}"""


@dataclass
class DeploymentEnv:
    """Environment-specific deployment config."""
    name: str
    domain: str
    environment: str  # development, staging, production
    debug: bool = False
    replicas: int = 1
    resources: dict = field(default_factory=dict)

    def to_dict(self) -> dict:
        return {
            "name": self.name, "domain": self.domain,
            "environment": self.environment, "debug": self.debug,
            "replicas": self.replicas, "resources": self.resources,
        }


class DockerComposeGenerator:
    """Generate production Docker Compose files."""

    @staticmethod
    def generate_production_compose(env: DeploymentEnv) -> str:
        """Generate production-ready docker-compose.yml."""
        return f"""version: '3.8'

# Production deployment for {env.name}
# Domain: {env.domain}
# Environment: {env.environment}

services:
  frontend:
    image: registry.example.com/clinic/frontend:{env.environment}-latest
    deploy:
      replicas: {env.replicas}
      resources:
        limits:
          cpus: '1.0'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=https://{env.domain}/api/v1
      - NEXT_PUBLIC_REALTIME_URL=wss://{env.domain}/realtime
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
    restart: unless-stopped
    networks:
      - clinic-network

  api:
    image: registry.example.com/clinic/api:{env.environment}-latest
    deploy:
      replicas: {env.replicas}
      resources:
        limits:
          cpus: '2.0'
          memory: 1G
        reservations:
          cpus: '1.0'
          memory: 512M
    environment:
      - DJANGO_SETTINGS_MODULE=clinic.settings.production
      - DATABASE_URL=${{DATABASE_URL}}
      - REDIS_URL=${{REDIS_URL}}
      - MONGO_URL=${{MONGO_URL}}
      - SECRET_KEY=${{SECRET_KEY}}
      - DEBUG={str(env.debug).lower()}
      - ALLOWED_HOSTS={env.domain}
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/health/"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
    restart: unless-stopped
    networks:
      - clinic-network

  realtime:
    image: registry.example.com/clinic/realtime:{env.environment}-latest
    deploy:
      replicas: {env.replicas}
    environment:
      - NODE_ENV=production
      - REDIS_URL=${{REDIS_URL}}
      - MONGO_URL=${{MONGO_URL}}
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3001/health"]
      interval: 30s
      timeout: 10s
      retries: 3
    restart: unless-stopped
    networks:
      - clinic-network

  postgres:
    image: postgres:16-alpine
    deploy:
      resources:
        limits:
          memory: 1G
    environment:
      - POSTGRES_DB=clinic
      - POSTGRES_USER=clinic_app
      - POSTGRES_PASSWORD=${{DB_PASSWORD}}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./backups/postgres:/backups
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U clinic_app"]
      interval: 10s
      timeout: 5s
      retries: 5
    restart: unless-stopped
    networks:
      - clinic-network

  mongodb:
    image: mongo:7
    deploy:
      resources:
        limits:
          memory: 1G
    volumes:
      - mongo_data:/data/db
    healthcheck:
      test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
      interval: 30s
      timeout: 10s
      retries: 3
    restart: unless-stopped
    networks:
      - clinic-network

  redis:
    image: redis:7-alpine
    deploy:
      resources:
        limits:
          memory: 512M
    command: redis-server --appendonly yes --maxmemory 256mb --maxmemory-policy allkeys-lru
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5
    restart: unless-stopped
    networks:
      - clinic-network

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/ssl:/etc/nginx/ssl:ro
      - ./nginx/logs:/var/log/nginx
      - static_files:/var/www/static:ro
      - media_files:/var/www/media:ro
    depends_on:
      - frontend
      - api
      - realtime
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost/health"]
      interval: 30s
      timeout: 10s
      retries: 3
    restart: unless-stopped
    networks:
      - clinic-network

volumes:
  postgres_data:
  mongo_data:
  redis_data:
  static_files:
  media_files:

networks:
  clinic-network:
    driver: bridge"""


class NginxConfigGenerator:
    """Generate production Nginx configuration."""

    @staticmethod
    def generate_production_config(env: DeploymentEnv) -> str:
        return f"""# Production Nginx config for {env.domain}
worker_processes auto;
worker_rlimit_nofile 65535;

events {{
    worker_connections 4096;
    use epoll;
    multi_accept on;
}}

http {{
    # Basic settings
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;
    client_max_body_size 50M;

    # Logging
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for" '
                    'rt=$request_time uct="$upstream_connect_time" '
                    'uht="$upstream_header_time" urt="$upstream_response_time"';
    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log warn;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types text/plain text/css text/xml application/json 
               application/javascript application/xml+rss 
               application/atom+xml image/svg+xml;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login_limit:10m rate=5r/m;

    # Upstreams
    upstream frontend {{
        least_conn;
        server frontend:3000;
        keepalive 32;
    }}

    upstream django_api {{
        least_conn;
        server api:8000;
        keepalive 32;
    }}

    upstream node_api {{
        least_conn;
        server realtime:3001;
        keepalive 32;
    }}

    # HTTP → HTTPS redirect
    server {{
        listen 80;
        server_name {env.domain} www.{env.domain};
        return 301 https://$server_name$request_uri;
    }}

    # HTTPS server
    server {{
        listen 443 ssl http2;
        server_name {env.domain} www.{env.domain};

        # SSL
        ssl_certificate /etc/nginx/ssl/fullchain.pem;
        ssl_certificate_key /etc/nginx/ssl/privkey.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384;
        ssl_prefer_server_ciphers off;
        ssl_session_cache shared:SSL:10m;
        ssl_session_timeout 1d;
        ssl_session_tickets off;

        # Security headers
        add_header X-Frame-Options DENY always;
        add_header X-Content-Type-Options nosniff always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy strict-origin-when-cross-origin always;
        add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;
        add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
        add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' wss://{env.domain};" always;

        # Health check endpoint
        location /health {{
            access_log off;
            return 200 'healthy\\n';
            add_header Content-Type text/plain;
        }}

        # Frontend (Next.js)
        location / {{
            proxy_pass http://frontend;
            proxy_http_version 1.1;
            proxy_set_header Connection "";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
            
            # Next.js static assets caching
            location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {{
                expires 1y;
                add_header Cache-Control "public, immutable";
            }}
        }}

        # Django REST API
        location /api/v1/ {{
            limit_req zone=api_limit burst=20 nodelay;
            
            proxy_pass http://django_api;
            proxy_http_version 1.1;
            proxy_set_header Connection "";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            
            # Timeouts
            proxy_connect_timeout 60s;
            proxy_send_timeout 60s;
            proxy_read_timeout 60s;
            
            # Error handling
            proxy_next_upstream error timeout http_500 http_502 http_503 http_504;
            proxy_next_upstream_tries 3;
        }}

        # Login endpoint - stricter rate limit
        location /api/v1/auth/login {{
            limit_req zone=login_limit burst=5 nodelay;
            proxy_pass http://django_api;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        }}

        # Node realtime API (WebSocket/SSE)
        location /realtime/ {{
            proxy_pass http://node_api;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection "upgrade";
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            
            # Long-lived connections
            proxy_read_timeout 86400;
            proxy_send_timeout 86400;
        }}

        # Static files
        location /static/ {{
            alias /var/www/static/;
            expires 30d;
            add_header Cache-Control "public";
            access_log off;
        }}

        # Media files
        location /media/ {{
            alias /var/www/media/;
            expires 7d;
            add_header Cache-Control "public";
        }}

        # Deny hidden files
        location ~ /\\. {{
            deny all;
            access_log off;
            log_not_found off;
        }}
    }}
}}"""


class DeploymentScripts:
    """Generate deployment automation scripts."""

    @staticmethod
    def generate_deploy_script(env: DeploymentEnv) -> str:
        return f"""#!/bin/bash
# Deployment script for {env.name}
# Usage: ./deploy.sh [tag]
set -euo pipefail

ENV={env.environment}
TAG=${{1:-latest}}
COMPOSE_FILE="docker-compose.${{ENV}}.yml"

echo "=== Deploying {env.name} ==="
echo "Environment: $ENV"
echo "Tag: $TAG"
echo "Domain: {env.domain}"

# Load environment variables
if [ -f .env.${{ENV}} ]; then
    export $(grep -v '^#' .env.${{ENV}} | xargs)
fi

# Pull latest images
echo "Pulling images..."
docker compose -f $COMPOSE_FILE pull

# Run database migrations
echo "Running migrations..."
docker compose -f $COMPOSE_FILE exec -T api python manage.py migrate --noinput

# Collect static files
echo "Collecting static files..."
docker compose -f $COMPOSE_FILE exec -T api python manage.py collectstatic --noinput

# Rolling update: scale up new, drain old, scale down old
echo "Deploying new version..."
docker compose -f $COMPOSE_FILE up -d --no-deps --scale api=2 api
sleep 10  # Wait for health checks
docker compose -f $COMPOSE_FILE up -d --no-deps --scale api=1 api

# Restart remaining services
echo "Restarting services..."
docker compose -f $COMPOSE_FILE up -d

# Health check
echo "Running health checks..."
sleep 15
for service in frontend api realtime; do
    if docker compose -f $COMPOSE_FILE exec -T $service curl -sf http://localhost:8000/health/ 2>/dev/null || \\
       docker compose -f $COMPOSE_FILE exec -T $service curl -sf http://localhost:3000/api/health 2>/dev/null || \\
       docker compose -f $COMPOSE_FILE exec -T $service curl -sf http://localhost:3001/health 2>/dev/null; then
        echo "✓ $service is healthy"
    else
        echo "✗ $service health check failed"
        exit 1
    fi
done

echo "=== Deployment complete ==="
echo "Verify at: https://{env.domain}/health"""

    @staticmethod
    def generate_backup_script() -> str:
        return """#!/bin/bash
# Backup script for Clinic System
set -euo pipefail

BACKUP_DIR="/backups/$(date +%Y%m%d_%H%M%S)"
RETENTION_DAYS=30

echo "=== Starting backup ==="
mkdir -p "$BACKUP_DIR"

# PostgreSQL backup
echo "Backing up PostgreSQL..."
docker compose exec -T postgres pg_dump -U clinic_app clinic | gzip > "$BACKUP_DIR/postgres.sql.gz"

# MongoDB backup
echo "Backing up MongoDB..."
docker compose exec -T mongodb mongodump --archive --gzip --db clinic > "$BACKUP_DIR/mongodb.archive.gz"

# Redis backup (RDB snapshot)
echo "Backing up Redis..."
docker compose exec -T redis redis-cli BGSAVE
sleep 5
docker cp $(docker compose ps -q redis):/data/dump.rdb "$BACKUP_DIR/redis.rdb"

# Compress everything
echo "Compressing backup..."
tar -czf "$BACKUP_DIR.tar.gz" -C "$(dirname $BACKUP_DIR)" "$(basename $BACKUP_DIR)"
rm -rf "$BACKUP_DIR"

# Upload to remote storage (optional)
# aws s3 cp "$BACKUP_DIR.tar.gz" s3://clinic-backups/

echo "Backup saved to: $BACKUP_DIR.tar.gz"

# Cleanup old backups
find /backups -name "*.tar.gz" -mtime +$RETENTION_DAYS -delete
echo "=== Backup complete ===\""""

    @staticmethod
    def generate_ssl_renewal_script() -> str:
        return """#!/bin/bash
# SSL certificate renewal script
set -euo pipefail

CERT_DIR="/etc/letsencrypt/live/clinic.example.com"
NGINX_CONTAINER="clinic-nginx-1"

echo "=== Renewing SSL certificates ==="

# Renew certificates
docker run --rm \\
    -v /etc/letsencrypt:/etc/letsencrypt \\
    -v /var/lib/letsencrypt:/var/lib/letsencrypt \\
    certbot/certbot renew --quiet

# Copy new certificates to nginx volume
docker cp $CERT_DIR/fullchain.pem $NGINX_CONTAINER:/etc/nginx/ssl/fullchain.pem
docker cp $CERT_DIR/privkey.pem $NGINX_CONTAINER:/etc/nginx/ssl/privkey.pem

# Reload nginx
docker exec $NGINX_CONTAINER nginx -s reload

echo "=== SSL renewal complete ===\""""


class SystemdServiceGenerator:
    """Generate systemd service files for Docker Compose."""

    @staticmethod
    def generate_compose_service(domain: str) -> str:
        return f"""[Unit]
Description=Clinic System Docker Compose
Requires=docker.service
After=docker.service network-online.target
Wants=network-online.target

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=/opt/clinic
ExecStart=/usr/bin/docker compose -f docker-compose.prod.yml up -d
ExecStop=/usr/bin/docker compose -f docker-compose.prod.yml down
ExecReload=/usr/bin/docker compose -f docker-compose.prod.yml restart
TimeoutStartSec=300

[Install]
WantedBy=multi-user.target"""

    @staticmethod
    def generate_backup_timer() -> str:
        return """[Unit]
Description=Daily backup for Clinic System
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
WorkingDirectory=/opt/clinic
ExecStart=/opt/clinic/scripts/backup.sh
StandardOutput=journal
StandardError=journal"""

    @staticmethod
    def generate_backup_timer_unit() -> str:
        return """[Unit]
Description=Run backup daily at 3 AM

[Timer]
OnCalendar=daily
Persistent=true

[Install]
WantedBy=timers.target"""


class MonitoringConfig:
    """Generate monitoring configuration."""

    @staticmethod
    def generate_prometheus_config(domain: str) -> str:
        return f"""global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'clinic-api'
    static_configs:
      - targets: ['api:8000']
    metrics_path: '/metrics'

  - job_name: 'clinic-frontend'
    static_configs:
      - targets: ['frontend:3000']
    metrics_path: '/api/metrics'

  - job_name: 'clinic-realtime'
    static_configs:
      - targets: ['realtime:3001']
    metrics_path: '/metrics'

  - job_name: 'postgres'
    static_configs:
      - targets: ['postgres-exporter:9187']

  - job_name: 'redis'
    static_configs:
      - targets: ['redis-exporter:9121']

  - job_name: 'nginx'
    static_configs:
      - targets: ['nginx-exporter:9113']

alerting:
  alertmanagers:
    - static_configs:
        - targets: ['alertmanager:9093']"""
