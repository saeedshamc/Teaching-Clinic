# راه‌حل تمرین‌های جلسهٔ ۱۴۳

## آسان
```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
ENV DOTNET_RUNNING_IN_CONTAINER=true
COPY --from=build /app/publish .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "DockerDemo143.dll"]
```
`.dockerignore`: `TestResults/`, `*.md`, `.github/`, `docs/`

## متوسط
```dockerfile
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD curl -f http://localhost:8080/health || exit 1
```
Compose با postgres:
```yaml
db:
  image: postgres:16
  environment:
    POSTGRES_PASSWORD: ${DB_PASSWORD}
  volumes: [pgdata:/var/lib/postgresql/data]
```

## سخت
```yaml
- name: Build and push
  uses: docker/build-push-action@v6
  with:
    context: .
    push: true
    tags: ghcr.io/${{ github.repository }}:latest
```
