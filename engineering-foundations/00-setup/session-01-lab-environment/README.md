# جلسهٔ ۱ — راه‌اندازی محیط Lab (از صفر)

## اهداف یادگیری
- فهمیدن اینکه labها کجا و چطور اجرا می‌شوند
- نصب Git، ادیتور، Docker، و یک راه برای اجرای Linux واقعی
- قانون ایمنی: تمرین‌های سرور فقط داخل container/VM
- اجرای اولین lab container

## پیش‌نیازها
- هیچ — این جلسه از صفر شروع می‌کند

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — lab یعنی چه؟

در این دوره همهٔ دستورات Linux روی **ماشین واقعی شما** اجرا نمی‌شوند. دو راه امن:

| راه | مناسب | هزینه |
|---|---|---|
| Docker container | اکثر sessionها (سبک، سریع) | Docker Desktop |
| VM (Multipass/VirtualBox/Vagrant) | sessionهایی که systemd واقعی لازم دارند | RAM/CPU بیشتر |

**قانون طلایی:** هرگز `rm -rf /` یا دستور مخرب را روی host نزنید. همه‌چیز داخل `ef-lab` container یا VM.

## مبحث ۲ — نصب ابزارها

### Windows
1. **WSL2**: `wsl --install` در PowerShell (admin) → ری‌استارت → Ubuntu نصب می‌شود
2. **Docker Desktop**: از docker.com — WSL2 backend را فعال کنید
3. **Git**: `winget install Git.Git`
4. **VS Code**: `winget install Microsoft.VisualStudioCode`

### Linux (Ubuntu/Debian)
```bash
sudo apt update && sudo apt install -y git docker.io docker-compose-v2
sudo usermod -aG docker $USER   # relogin لازم است
```

### macOS
```bash
brew install git docker docker-compose
# یا Docker Desktop از docker.com
```

## مبحث ۳ — VM برای sessionهای systemd

بعضی sessionها (systemd, journald, firewall) به systemd واقعی نیاز دارند که در container ساده کار نمی‌کند. دو راه:

**Multipass** (پیشنهادی — سریع و ساده):
```bash
sudo snap install multipass   # Ubuntu
multipass launch 24.04 --name ef-vm
multipass shell ef-vm
```

**VirtualBox**: ISO اوبونتو 24.04 دانلود و نصب کنید.

## مبحث ۴ — اولین lab container

```bash
cd engineering-foundations/00-setup/session-01-lab-environment/src
docker compose -f lab-compose.yml up -d
docker exec -it ef-lab bash
# حالا داخل Ubuntu 24.04 هستید — هر کاری بکنید خراب نمی‌شود
exit
docker compose -f lab-compose.yml down
```

## مبحث ۵ — verify نصب

```bash
bash src/check-lab.sh
```

خروجی `[OK]`/`[FAIL]` برای هر ابزار. هر `FAIL` را برطرف کنید قبل از ادامه.

## کد مهم

`src/check-lab.sh` — اسکریپت read-only که همهٔ پیش‌نیازها را چک می‌کند.
`src/lab-compose.yml` — container Ubuntu با mount برای workspace.

## چه چیزهایی خراب می‌شود (what goes wrong)

| مشکل | علت | راه‌حل |
|---|---|---|
| `docker: command not found` | نصب نشده یا PATH | نصب + ری‌استارت terminal |
| `permission denied` روی docker | کاربر در گروه docker نیست | `usermod -aG docker $USER` + relogin |
| WSL نصب شد ولی docker کار نمی‌کند | Docker Desktop WSL integration خاموش | Settings → Resources → WSL integration |
| `multipass: command not found` | snap نیست | VirtualBox استفاده کنید |

## بهترین Practices
- lab container را با `docker compose down` تمیز ببندید
- workspace را mount کنید تا فایل‌هایتان بماند
- اسکریپت‌های `check-lab.sh` را هر session اول اجرا کنید

## جمع‌بندی

شما باید الان: git + editor + docker + یک Linux واقعی (container یا VM) داشته باشید و `check-lab.sh` سبز باشد.

**جلسهٔ بعدی:** session-02 — نصب Python، Node و ابزارهای lab

## لینک‌های مرتبط
- `Docker/` — دورهٔ کامل Docker
- `Bash/` — دورهٔ Bash
