"""Capstone: Full-stack system architecture and API design.

A realistic system: Next.js frontend + Django REST API + Node/Next.js API
with PostgreSQL, Redis, MongoDB, deployed behind Nginx with TLS.
"""
import json
from dataclasses import dataclass, field
from enum import Enum


class ServiceType(Enum):
    FRONTEND = "frontend"
    API = "api"
    DATABASE = "database"
    CACHE = "cache"
    STORAGE = "storage"


@dataclass
class Service:
    """A service in the architecture."""
    name: str
    type: ServiceType
    tech: str
    port: int = None
    description: str = ""

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "type": self.type.value,
            "tech": self.tech,
            "port": self.port,
            "description": self.description,
        }


@dataclass
class ArchitectureDiagram:
    """System architecture diagram."""
    name: str
    services: list[Service] = field(default_factory=list)
    connections: list[tuple[str, str, str]] = field(default_factory=list)  # (from, to, protocol)

    def add_service(self, service: Service) -> None:
        self.services.append(service)

    def add_connection(self, from_svc: str, to_svc: str, protocol: str) -> None:
        self.connections.append((from_svc, to_svc, protocol))

    def to_mermaid(self) -> str:
        """Generate Mermaid diagram."""
        lines = ["graph TD"]
        for svc in self.services:
            lines.append(f"    {svc.name}[{svc.name}\\n{svc.tech}]")
        for from_svc, to_svc, protocol in self.connections:
            lines.append(f"    {from_svc} -->|{protocol}| {to_svc}")
        return "\n".join(lines)

    def to_dict(self) -> dict:
        return {
            "name": self.name,
            "services": [s.to_dict() for s in self.services],
            "connections": [
                {"from": f, "to": t, "protocol": p}
                for f, t, p in self.connections
            ]
        }


class CapstoneArchitecture:
    """Capstone system architecture."""

    @staticmethod
    def create_architecture() -> ArchitectureDiagram:
        """Create the capstone architecture."""
        arch = ArchitectureDiagram(name="Clinic Management System")
        
        # Services
        arch.add_service(Service("NextJS-FE", ServiceType.FRONTEND, "Next.js 14", 3000, "Patient-facing frontend"))
        arch.add_service(Service("Django-API", ServiceType.API, "Django REST Framework", 8000, "Main REST API"))
        arch.add_service(Service("Node-API", ServiceType.API, "Next.js API Routes", 3001, "Realtime/notification API"))
        arch.add_service(Service("PostgreSQL", ServiceType.DATABASE, "PostgreSQL 16", 5432, "Primary database"))
        arch.add_service(Service("MongoDB", ServiceType.DATABASE, "MongoDB 7", 27017, "Document store for logs"))
        arch.add_service(Service("Redis", ServiceType.CACHE, "Redis 7", 6379, "Cache + sessions + rate limiting"))
        arch.add_service(Service("Nginx", ServiceType.FRONTEND, "Nginx", 80, "Reverse proxy + TLS"))
        
        # Connections
        arch.add_connection("Nginx", "NextJS-FE", "HTTP/HTTPS")
        arch.add_connection("Nginx", "Django-API", "HTTP/HTTPS")
        arch.add_connection("Nginx", "Node-API", "HTTP/HTTPS")
        arch.add_connection("NextJS-FE", "Django-API", "HTTP")
        arch.add_connection("NextJS-FE", "Node-API", "HTTP")
        arch.add_connection("Django-API", "PostgreSQL", "TCP")
        arch.add_connection("Django-API", "Redis", "TCP")
        arch.add_connection("Django-API", "MongoDB", "TCP")
        arch.add_connection("Node-API", "Redis", "TCP")
        arch.add_connection("Node-API", "MongoDB", "TCP")
        
        return arch

    @staticmethod
    def generate_docker_compose() -> str:
        """Generate Docker Compose for the architecture."""
        return """version: '3.8'

services:
  # Frontend
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://api:8000
      - NEXT_PUBLIC_REALTIME_URL=http://realtime:3001
    depends_on:
      - api
      - realtime

  # Django REST API
  api:
    build: ./api
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:postgres@postgres:5432/clinic
      - REDIS_URL=redis://redis:6379/0
      - MONGO_URL=mongodb://mongodb:27017/clinic
      - SECRET_KEY=${SECRET_KEY}
      - DEBUG=False
    depends_on:
      - postgres
      - redis
      - mongodb

  # Node/Next.js Realtime API
  realtime:
    build: ./realtime
    ports:
      - "3001:3001"
    environment:
      - REDIS_URL=redis://redis:6379/0
      - MONGO_URL=mongodb://mongodb:27017/clinic
    depends_on:
      - redis
      - mongodb

  # Database
  postgres:
    image: postgres:16-alpine
    environment:
      - POSTGRES_DB=clinic
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  mongodb:
    image: mongo:7
    volumes:
      - mongo_data:/data/db
    ports:
      - "27017:27017"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data

  # Nginx reverse proxy
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - api
      - realtime

volumes:
  postgres_data:
  mongo_data:
  redis_data:
"""


@dataclass
class APIEndpoint:
    """An API endpoint."""
    method: str  # GET, POST, PUT, PATCH, DELETE
    path: str
    description: str
    auth_required: bool = True
    request_body: dict = None
    response_schema: dict = None
    status_codes: list[int] = field(default_factory=lambda: [200])

    def to_dict(self) -> dict:
        return {
            "method": self.method,
            "path": self.path,
            "description": self.description,
            "auth_required": self.auth_required,
            "request_body": self.request_body,
            "response_schema": self.response_schema,
            "status_codes": self.status_codes,
        }


class APIDesigner:
    """Design REST API for the capstone system."""

    @staticmethod
    def create_patient_endpoints() -> list[APIEndpoint]:
        """Patient management endpoints."""
        return [
            APIEndpoint("GET", "/api/v1/patients", "List patients", auth_required=True,
                       response_schema={"type": "array", "items": {"$ref": "#/components/schemas/Patient"}}),
            APIEndpoint("POST", "/api/v1/patients", "Create patient", auth_required=True,
                       request_body={"$ref": "#/components/schemas/PatientCreate"},
                       status_codes=[201]),
            APIEndpoint("GET", "/api/v1/patients/{id}", "Get patient by ID", auth_required=True,
                       response_schema={"$ref": "#/components/schemas/Patient"}),
            APIEndpoint("PUT", "/api/v1/patients/{id}", "Update patient", auth_required=True,
                       request_body={"$ref": "#/components/schemas/PatientUpdate"}),
            APIEndpoint("DELETE", "/api/v1/patients/{id}", "Delete patient", auth_required=True,
                       status_codes=[204]),
            APIEndpoint("GET", "/api/v1/patients/{id}/appointments", "Get patient appointments", auth_required=True),
        ]

    @staticmethod
    def create_appointment_endpoints() -> list[APIEndpoint]:
        """Appointment endpoints."""
        return [
            APIEndpoint("GET", "/api/v1/appointments", "List appointments", auth_required=True,
                       response_schema={"type": "array", "items": {"$ref": "#/components/schemas/Appointment"}}),
            APIEndpoint("POST", "/api/v1/appointments", "Create appointment", auth_required=True,
                       request_body={"$ref": "#/components/schemas/AppointmentCreate"},
                       status_codes=[201]),
            APIEndpoint("GET", "/api/v1/appointments/{id}", "Get appointment", auth_required=True),
            APIEndpoint("PUT", "/api/v1/appointments/{id}", "Update appointment", auth_required=True),
            APIEndpoint("DELETE", "/api/v1/appointments/{id}", "Cancel appointment", auth_required=True,
                       status_codes=[204]),
            APIEndpoint("POST", "/api/v1/appointments/{id}/confirm", "Confirm appointment", auth_required=True),
            APIEndpoint("POST", "/api/v1/appointments/{id}/cancel", "Cancel appointment", auth_required=True),
        ]

    @staticmethod
    def create_auth_endpoints() -> list[APIEndpoint]:
        """Authentication endpoints."""
        return [
            APIEndpoint("POST", "/api/v1/auth/login", "User login", auth_required=False,
                       request_body={"email": "string", "password": "string"},
                       response_schema={"access_token": "string", "refresh_token": "string"}),
            APIEndpoint("POST", "/api/v1/auth/refresh", "Refresh token", auth_required=False,
                       request_body={"refresh_token": "string"},
                       response_schema={"access_token": "string"}),
            APIEndpoint("POST", "/api/v1/auth/logout", "User logout", auth_required=True,
                       status_codes=[204]),
            APIEndpoint("GET", "/api/v1/auth/me", "Get current user", auth_required=True),
            APIEndpoint("POST", "/api/v1/auth/register", "User registration", auth_required=False,
                       request_body={"$ref": "#/components/schemas/UserCreate"},
                       status_codes=[201]),
        ]

    @staticmethod
    def create_notification_endpoints() -> list[APIEndpoint]:
        """Notification endpoints (Node API)."""
        return [
            APIEndpoint("GET", "/api/v1/notifications", "List notifications", auth_required=True),
            APIEndpoint("POST", "/api/v1/notifications/{id}/read", "Mark as read", auth_required=True),
            APIEndpoint("GET", "/api/v1/notifications/stream", "SSE stream", auth_required=True),
        ]

    @staticmethod
    def generate_openapi_spec() -> dict:
        """Generate OpenAPI specification."""
        return {
            "openapi": "3.0.3",
            "info": {
                "title": "Clinic Management API",
                "version": "1.0.0",
                "description": "REST API for clinic management system"
            },
            "servers": [
                {"url": "https://api.clinic.example.com", "description": "Production"},
                {"url": "http://localhost:8000", "description": "Development"},
            ],
            "paths": {
                "/api/v1/patients": {
                    "get": {
                        "summary": "List patients",
                        "security": [{"BearerAuth": []}],
                        "responses": {"200": {"description": "List of patients"}}
                    },
                    "post": {
                        "summary": "Create patient",
                        "security": [{"BearerAuth": []}],
                        "requestBody": {"content": {"application/json": {"schema": {"$ref": "#/components/schemas/PatientCreate"}}}},
                        "responses": {"201": {"description": "Patient created"}}
                    }
                },
                "/api/v1/appointments": {
                    "get": {"summary": "List appointments", "security": [{"BearerAuth": []}]},
                    "post": {"summary": "Create appointment", "security": [{"BearerAuth": []}]},
                },
                "/api/v1/auth/login": {
                    "post": {
                        "summary": "User login",
                        "requestBody": {"content": {"application/json": {"schema": {"$ref": "#/components/schemas/LoginRequest"}}}},
                        "responses": {"200": {"description": "Login successful"}}
                    }
                }
            },
            "components": {
                "securitySchemes": {
                    "BearerAuth": {"type": "http", "scheme": "bearer", "bearerFormat": "JWT"}
                },
                "schemas": {
                    "Patient": {
                        "type": "object",
                        "properties": {
                            "id": {"type": "integer"},
                            "name": {"type": "string"},
                            "email": {"type": "string", "format": "email"},
                            "phone": {"type": "string"},
                            "date_of_birth": {"type": "string", "format": "date"},
                            "created_at": {"type": "string", "format": "date-time"},
                        }
                    },
                    "PatientCreate": {
                        "type": "object",
                        "required": ["name", "email"],
                        "properties": {
                            "name": {"type": "string"},
                            "email": {"type": "string", "format": "email"},
                            "phone": {"type": "string"},
                            "date_of_birth": {"type": "string", "format": "date"},
                        }
                    },
                    "Appointment": {
                        "type": "object",
                        "properties": {
                            "id": {"type": "integer"},
                            "patient_id": {"type": "integer"},
                            "doctor_id": {"type": "integer"},
                            "date_time": {"type": "string", "format": "date-time"},
                            "status": {"type": "string", "enum": ["scheduled", "confirmed", "cancelled", "completed"]},
                            "notes": {"type": "string"},
                        }
                    },
                    "LoginRequest": {
                        "type": "object",
                        "required": ["email", "password"],
                        "properties": {
                            "email": {"type": "string", "format": "email"},
                            "password": {"type": "string"},
                        }
                    }
                }
            }
        }


class DatabaseSchema:
    """Database schema design."""

    @staticmethod
    def create_postgres_schema() -> dict:
        """PostgreSQL schema for clinic data."""
        return {
            "tables": {
                "users": {
                    "columns": {
                        "id": "SERIAL PRIMARY KEY",
                        "email": "VARCHAR(255) UNIQUE NOT NULL",
                        "password_hash": "VARCHAR(255) NOT NULL",
                        "role": "VARCHAR(50) NOT NULL DEFAULT 'patient'",
                        "created_at": "TIMESTAMP DEFAULT NOW()",
                        "updated_at": "TIMESTAMP DEFAULT NOW()",
                    },
                    "indexes": ["email", "role"]
                },
                "patients": {
                    "columns": {
                        "id": "SERIAL PRIMARY KEY",
                        "user_id": "INTEGER REFERENCES users(id)",
                        "name": "VARCHAR(255) NOT NULL",
                        "email": "VARCHAR(255) UNIQUE NOT NULL",
                        "phone": "VARCHAR(20)",
                        "date_of_birth": "DATE",
                        "created_at": "TIMESTAMP DEFAULT NOW()",
                    },
                    "indexes": ["email", "user_id"]
                },
                "doctors": {
                    "columns": {
                        "id": "SERIAL PRIMARY KEY",
                        "user_id": "INTEGER REFERENCES users(id)",
                        "name": "VARCHAR(255) NOT NULL",
                        "specialization": "VARCHAR(100)",
                        "license_number": "VARCHAR(50) UNIQUE",
                        "created_at": "TIMESTAMP DEFAULT NOW()",
                    },
                    "indexes": ["specialization", "license_number"]
                },
                "appointments": {
                    "columns": {
                        "id": "SERIAL PRIMARY KEY",
                        "patient_id": "INTEGER REFERENCES patients(id)",
                        "doctor_id": "INTEGER REFERENCES doctors(id)",
                        "date_time": "TIMESTAMP NOT NULL",
                        "status": "VARCHAR(20) DEFAULT 'scheduled'",
                        "notes": "TEXT",
                        "created_at": "TIMESTAMP DEFAULT NOW()",
                        "updated_at": "TIMESTAMP DEFAULT NOW()",
                    },
                    "indexes": ["patient_id", "doctor_id", "date_time", "status"]
                },
                "medical_records": {
                    "columns": {
                        "id": "SERIAL PRIMARY KEY",
                        "patient_id": "INTEGER REFERENCES patients(id)",
                        "doctor_id": "INTEGER REFERENCES doctors(id)",
                        "appointment_id": "INTEGER REFERENCES appointments(id)",
                        "diagnosis": "TEXT",
                        "prescription": "TEXT",
                        "notes": "TEXT",
                        "created_at": "TIMESTAMP DEFAULT NOW()",
                    },
                    "indexes": ["patient_id", "doctor_id", "appointment_id"]
                }
            }
        }

    @staticmethod
    def create_mongodb_collections() -> dict:
        """MongoDB collections for logs and notifications."""
        return {
            "collections": {
                "audit_logs": {
                    "description": "System audit trail",
                    "indexes": ["user_id", "action", "timestamp"],
                    "sample": {
                        "user_id": "ObjectId",
                        "action": "patient_created",
                        "entity_type": "patient",
                        "entity_id": "123",
                        "timestamp": "2024-01-01T00:00:00Z",
                        "ip_address": "192.168.1.1"
                    }
                },
                "notifications": {
                    "description": "User notifications",
                    "indexes": ["user_id", "read", "created_at"],
                    "sample": {
                        "user_id": "ObjectId",
                        "type": "appointment_reminder",
                        "title": "Appointment Tomorrow",
                        "message": "You have an appointment tomorrow at 10:00 AM",
                        "read": False,
                        "created_at": "2024-01-01T00:00:00Z"
                    }
                },
                "analytics_events": {
                    "description": "Analytics events",
                    "indexes": ["event_type", "user_id", "timestamp"],
                    "sample": {
                        "event_type": "page_view",
                        "user_id": "ObjectId",
                        "session_id": "abc123",
                        "timestamp": "2024-01-01T00:00:00Z",
                        "properties": {"page": "/dashboard"}
                    }
                }
            }
        }


class RedisDesign:
    """Redis cache and session design."""

    @staticmethod
    def create_redis_schema() -> dict:
        """Redis key patterns and TTLs."""
        return {
            "keys": {
                "session:{user_id}": {
                    "type": "hash",
                    "ttl": 86400,
                    "description": "User session data"
                },
                "cache:patient:{id}": {
                    "type": "string",
                    "ttl": 300,
                    "description": "Cached patient data (5 min)"
                },
                "cache:appointments:{date}": {
                    "type": "string",
                    "ttl": 60,
                    "description": "Cached appointments for date (1 min)"
                },
                "rate_limit:{ip}": {
                    "type": "string",
                    "ttl": 60,
                    "description": "Rate limiting counter"
                },
                "queue:notifications": {
                    "type": "list",
                    "ttl": None,
                    "description": "Notification queue"
                },
                "lock:appointment:{id}": {
                    "type": "string",
                    "ttl": 30,
                    "description": "Distributed lock for appointment booking"
                }
            },
            "patterns": {
                "cache_aside": "Check cache → if miss, query DB → store in cache",
                "write_through": "Write to cache + DB simultaneously",
                "pub_sub": "Real-time notifications via Redis pub/sub"
            }
        }


class DeploymentConfig:
    """Deployment configuration."""

    @staticmethod
    def generate_nginx_config() -> str:
        """Generate Nginx reverse proxy config."""
        return """# Nginx reverse proxy for Clinic System
upstream frontend {
    server frontend:3000;
}

upstream django_api {
    server api:8000;
}

upstream node_api {
    server realtime:3001;
}

server {
    listen 80;
    server_name clinic.example.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name clinic.example.com;

    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;

    # Security headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=31536000" always;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Django API
    location /api/v1/ {
        proxy_pass http://django_api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Node realtime API
    location /realtime/ {
        proxy_pass http://node_api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Static files
    location /static/ {
        alias /var/www/static/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Media files
    location /media/ {
        alias /var/www/media/;
        expires 7d;
    }
}"""

    @staticmethod
    def generate_dockerfile(service: str) -> str:
        """Generate Dockerfile for a service."""
        dockerfiles = {
            "frontend": """FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
RUN npm ci --production
EXPOSE 3000
CMD ["npm", "start"]""",
            "api": """FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN python manage.py collectstatic --noinput
EXPOSE 8000
CMD ["gunicorn", "clinic.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "4"]""",
            "realtime": """FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]"""
        }
        return dockerfiles.get(service, "")
