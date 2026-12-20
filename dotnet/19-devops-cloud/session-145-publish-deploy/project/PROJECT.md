# پروژه: Deploy Pipeline

یک deploy pipeline کامل بسازید:
- `deploy.sh` که publish + upload + restart کند
- `appsettings.Production.json` با environment-specific config
- `Properties/PublishProfiles/FolderProfile.pubxml`
- README با deployment guide برای Linux (systemd) و Windows (IIS)

## معیار موفقیت
- `dotnet publish` موفق
- deploy.sh executable و مستند
- systemd service file در README
