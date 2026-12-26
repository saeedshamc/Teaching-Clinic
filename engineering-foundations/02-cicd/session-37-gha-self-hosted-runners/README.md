# جلسهٔ ۳۷ — GitHub Actions: Self-Hosted Runners

## اهداف یادگیری
- self-hosted runner چیست و چه زمانی لازم است
- نصب runner روی VPS/VM
- labels و runner groups
- security risks و mitigation

## پیش‌نیازها
- session-33 تا 36

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — چه زمانی self-hosted؟

| hosted (GitHub) | self-hosted |
|---|---|
| آسان، managed | کنترل کامل environment |
| محدودیت resource/duration | منابع خودتان |
| عمومی برای OS استاندارد | نیاز به GPU، VPN، یا image خاص |
| هزینه per-minute | هزینه سرور ثابت |

استفاده‌های رایج: build سنگین، dependency روی شبکهٔ داخلی، GPU testing، compliance.

## مبحث ۲ — معماری

```
GitHub → job → self-hosted runner (ماشین شما) → execute → report back
```

Runner یک agent کوچک است که GitHub به آن job می‌دهد.

## مبحث ۳ — نصب (خلاصه)

```bash
# روی VPS Ubuntu
mkdir actions-runner && cd actions-runner
curl -o runner.tar.gz -L https://github.com/actions/runner/releases/download/v2.321.0/actions-runner-linux-x64-2.321.0.tar.gz
tar xzf runner.tar.gz
./config.sh --url https://github.com/org/repo --token <REGISTRATION_TOKEN>
sudo ./svc.sh install && sudo ./svc.sh start
```

- registration token از Settings → Actions → Runners → New self-hosted runner
- runner به‌عنوان service نصب می‌شود
- `./run.sh` برای foreground debug

## مبحث ۴ — labels

```yaml
runs-on: [self-hosted, linux, gpu]
```

- runner بدون label فقط `self-hosted` دارد
- labelهای سفارشی برای تفکیک (مثلاً `gpu` برای jobهای ML)
- runner groups برای محدود کردن دسترسی repoها

## مبحث ۵ — امنیت (مهم!)

Self-hosted runner روی repo عمومی = **خیلی خطرناک** چون هر کسی می‌تواند workflow بفرستد و روی ماشین شما اجرا شود.

Mitigations:
- فقط برای repoهای private/trusted
- runner ephemeral (هر job VM/container تازه — autoscaler مثل actions-runner-controller)
- runner را در container ایزوله اجرا کنید
- `--ephemeral` flag → runner بعد هر job unregister می‌شود
- network segmentation — runner به internals دسترسی نداشته باشد مگر لازم

## مبحث ۶ — پیاده‌سازی

`src/self-hosted-job.yml` — workflow که روی self-hosted runner اجرا می‌شود.
`src/runner-setup.sh` — اسکریپت نصب runner (idempotent-ish، با checkها).
`src/runner-security.md` — checklist امنیتی.

## کد
- workflow + setup script + security checklist

**توجه:** runner واقعی روی GitHub نصب نشد — فقط config و اسکریپت prepare شد.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| job pickup نمی‌شود | runner offline | `svc.sh status`، لاگ runner |
| permission denied | runner user دسترسی ندارد | user/group مناسب |
| disk پر | build artifacts | retention + cleanup cron |
| workflow امنیتی | repo public | private repos only + ephemeral |
| runner version قدیمی | auto-update خاموش | `--disableupdate` را فقط موقت بگذارید |

## بهترین Practices
- [ ] self-hosted فقط برای repoهای trusted
- [ ] ephemeral runners برای untrusted code
- [ ] runner در container/VM ایزوله
- [ ] monitoring روی runner health
- [ ] labels دقیق برای routing jobها

## جمع‌بندی

Self-hosted runner را شناختید — قدرتمند ولی با ریسک امنیتی که باید مدیریت شود.

**جلسهٔ بعدی:** session-38 — GitLab CI Basics

## لینک‌های مرتبط
- session-49 — pipeline security دقیق‌تر
- `dotnet/19-devops-cloud` — self-hosted agents
