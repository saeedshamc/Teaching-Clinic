# جلسهٔ ۱۴۳ — Docker برای .NET

## اهداف یادگیری
- Multi-stage Dockerfile برای .NET
- `dotnet publish` با `UseAppHost=false`
- docker-compose برای orchestration
- `.dockerignore` برای build context تمیز
- Health check و restart policy

## پیش‌نیازها
- ASP.NET Core basics
- Docker basics (اختیاری)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرا Docker؟

- «روی ماشین من کار می‌کند» → حل می‌شود
- reproducible environment: SDK 10 + runtime 10
- deploy به هر جایی: VM، Kubernetes، Cloud
- isolation و security

## مبحث ۲ — Multi-stage Dockerfile

```dockerfile
# Stage 1: build
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["DockerDemo143.csproj", "./"]
RUN dotnet restore "DockerDemo143.csproj"
COPY . .
RUN dotnet publish "DockerDemo143.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Stage 2: runtime (کوچک‌تر — بدون SDK)
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
ENV ASPNETCORE_URLS=http://+:8080
ENV DOTNET_RUNNING_IN_CONTAINER=true
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "DockerDemo143.dll"]
```

**چرا دو stage؟**
- SDK image ~۸۰۰MB → runtime image ~۲۰۰MB
- نهایی فقط runtime + publish output
- attack surface کمتر (بدون compiler در production)

## مبحث ۳ — .dockerignore

```gitignore
bin/
obj/
*.user
.git/
.vs/
```

بدون آن `COPY . .` همهٔ build artifacts را به image می‌برد → image بزرگ و cache خراب.

## مبحث ۴ — docker-compose

```yaml
services:
  clinic-api:
    build: .
    ports: ["8080:8080"]
    environment:
      - ASPNETCORE_ENVIRONMENT=Production
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/health"]
      interval: 30s
      timeout: 5s
      retries: 3
```

- `restart: unless-stopped` — خودکار restart بعد از crash
- `healthcheck` — orchestrator می‌فهمد app سالم است یا نه
- `ports` — map container port به host

## مبحث ۵ — Build و Run

```bash
docker build -t clinic-api .
docker run -p 8080:8080 clinic-api
# یا
docker compose up -d --build
curl http://localhost:8080/health
```

## مبحث ۶ — Best Practices

- non-root user در runtime stage (`USER $APP_UID`)
- `DOTNET_RUNNING_IN_CONTAINER=true`
- secrets via env vars یا mounted secrets — نه در image
- `HEALTHCHECK` در Dockerfile یا compose
- pin version tags (`10.0` نه `latest`)

## اشتباهات رایج
- `COPY . .` بدون `.dockerignore` → image بزرگ
- SDK image در production
- hardcode connection string در image
- فراموش کردن `EXPOSE` (فقط documentation ولی convention مهم)

## جمع‌بندی

`src/` یک minimal API با Dockerfile چندمرحله‌ای و docker-compose کامل است — `dotnet build` موفق. Docker build در این محیط verify نشد (Docker daemon در دسترس نیست) ولی Dockerfile syntax استاندارد است.

**جلسهٔ بعدی:** session-144 — GitHub Actions CI
