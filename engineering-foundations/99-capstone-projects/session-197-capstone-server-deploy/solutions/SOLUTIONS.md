# راه‌حل تمرین‌ها — جلسهٔ ۱۹۷

## آسان

### ۱. realtime replicas

```yaml
realtime:
  deploy:
    replicas: 2  # برای HA و load distribution
```

Realtime API stateless است (از Redis برای session استفاده می‌کند) پس می‌توان چند instance داشت.

### ۲. S3 upload در backup

```bash
# Upload to S3
aws s3 cp "$BACKUP_DIR.tar.gz" "s3://clinic-backups/$(basename $BACKUP_DIR).tar.gz"
# Verify upload
aws s3 ls "s3://clinic-backups/" | tail -5
```

### ۳. docker-compose.staging.yml

```yaml
version: '3.8'
services:
  api:
    image: registry.example.com/clinic/api:staging-latest
    environment:
      - DEBUG=True
      - ALLOWED_HOSTS=staging.clinic.example.com
  frontend:
    image: registry.example.com/clinic/frontend:staging-latest
    environment:
      - NEXT_PUBLIC_API_URL=https://staging.clinic.example.com/api/v1
```

## متوسط

### ۴. Rollback در deploy.sh

```bash
if [ "${1:-}" = "rollback" ]; then
    echo "Rolling back to previous version..."
    docker compose -f $COMPOSE_FILE up -d --scale api=2 api
    sleep 10
    docker compose -f $COMPOSE_FILE up -d --scale api=1 api
    docker compose -f $COMPOSE_FILE up -d
    echo "Rollback complete"
    exit 0
fi
```

### ۵. Metrics endpoint محدود به internal

```nginx
location /metrics {
    allow 10.0.0.0/8;  # Internal network only
    allow 172.16.0.0/12;
    allow 192.168.0.0/16;
    deny all;
    proxy_pass http://django_api;
}
```

### ۶. docker-compose.override.yml

```yaml
version: '3.8'
services:
  api:
    ports:
      - "8000:8000"  # Expose for local debugging
    environment:
      - DEBUG=True
  frontend:
    ports:
      - "3000:3000"
  postgres:
    ports:
      - "5432:5432"
  redis:
    ports:
      - "6379:6379"
```

## سخت

### ۷. Blue-Green Deployment

```bash
#!/bin/bash
# blue-green-deploy.sh
ENV=blue  # Current active environment
NEW_ENV=green  # Target environment

# Deploy to green
docker compose -f docker-compose.green.yml up -d

# Health check green
sleep 30
if curl -f https://green.clinic.example.com/health; then
    # Switch DNS/load balancer to green
    aws route53 change-resource-record-sets \
        --hosted-zone-id $ZONE_ID \
        --change-batch '{"Changes":[{"Action":"UPSERT","ResourceRecordSet":{"Name":"clinic.example.com","Type":"A","TTL":60,"ResourceRecords":[{"Value":"'$GREEN_IP'"}]}}]}'
    
    # Keep blue for rollback
    echo "Green is now active. Blue kept for 1 hour."
else
    echo "Green failed health check. Staying on blue."
    docker compose -f docker-compose.green.yml down
fi
```

### ۸. PostgreSQL PITR با WAL

```yaml
postgres:
  command: |
    postgres
    -c wal_level=replica
    -c archive_mode=on
    -c archive_command='cp %p /backups/wal/%f'
    -c max_wal_senders=3
  volumes:
    - postgres_data:/var/lib/postgresql/data
    - /backups/wal:/backups/wal
```

### ۹. Auto-scaling policy

```yaml
# docker-compose.autoscale.yml
services:
  api:
    deploy:
      replicas: 2
      update_config:
        parallelism: 1
        delay: 10s
        failure_action: rollback
```

برای auto-scaling واقعی از Kubernetes HPA یا Docker Swarm autoscaling استفاده کنید.
