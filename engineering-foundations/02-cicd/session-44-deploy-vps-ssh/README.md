# جلسهٔ ۴۴ — Deploy روی VPS با SSH

## اهداف یادگیری
- deploy از GitHub Actions به VPS از طریق SSH
- rsync برای artifact sync
- health check بعد deploy
- rollback step در pipeline

## پیش‌نیازها
- session-30 (bash deploy)، session-25 (nginx)

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — معماری

```
GitHub Actions → SSH → VPS → rsync → restart service → health check
```

نیازمند: SSH keypair، VPS با SSH access، workflow secrets.

## مبحث ۲ — setup یک‌بار

```bash
# روی laptop — ساخت key مخصوص deploy
ssh-keygen -t ed25519 -f deploy_key -N ""
# public key را به VPS اضافه کنید
ssh-copy-id -i deploy_key.pub user@vps
# private key را در GitHub Secrets بگذارید: DEPLOY_SSH_KEY
# host/IP را در vars بگذارید: DEPLOY_HOST
```

## مبحث ۳ — GitHub Actions deploy job

```yaml
deploy:
  needs: build
  runs-on: ubuntu-latest
  environment: production
  steps:
    - uses: actions/checkout@v4
    - uses: webfactory/ssh-agent@v0.9.0
      with: {ssh-private-key: "${{ secrets.DEPLOY_SSH_KEY }}"}
    - run: |
        ssh-keyscan -H ${{ vars.DEPLOY_HOST }} >> ~/.ssh/known_hosts
    - uses: actions/download-artifact@v4
      with: {name: dist}
    - run: |
        rsync -avz --delete dist/ ${{ vars.DEPLOY_USER }}@${{ vars.DEPLOY_HOST }}:/srv/app/current/
        ssh ${{ vars.DEPLOY_USER }}@${{ vars.DEPLOY_HOST }} 'sudo systemctl restart app'
    - name: Health check
      run: |
        for i in {1..10}; do
          curl -sf https://${{ vars.DEPLOY_HOST }}/health && exit 0
          sleep 3
        done
        exit 1
```

## مبحث ۴ — rollback خودکار

```yaml
- name: Rollback on failure
  if: failure()
  run: |
    ssh ${{ vars.DEPLOY_USER }}@${{ vars.DEPLOY_HOST }} '
      cd /srv/app && \
      ln -sfn releases/previous current && \
      sudo systemctl restart app'
```

ساختار `releases/` روی VPS (از session-30):

```
/srv/app/
  releases/
    v1.2.3/
    v1.2.4/
  current -> releases/v1.2.4
```

Deploy جدید = release جدید + symlink switch + health check.

## مبحث ۵ — پیاده‌سازی

`src/deploy-vps.yml` — workflow کامل با SSH + rsync + health check + rollback.
`src/deploy-remote.sh` — script که روی VPS اجرا می‌شود (release management).
`src/health-check.sh` — retry logic.

## کد
- workflow + remote script + health check

**توجه:** VPS واقعی در دسترس نیست — workflow فقط syntax-validated شد. برای اجرای واقعی به VPS با SSH نیاز دارید.

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| SSH auth fail | key درست نیست | `ssh -i key user@host` تست کنید |
| host key verification | known_hosts ندارد | `ssh-keyscan` یا `StrictHostKeyChecking accept-new` |
| rsync permission denied | کاربر دسترسی ندارد | sudo یا group مناسب |
| health check timeout | app crash | لاگ service را ببینید |
| rollback هم fail | release خراب | manual SSH + investigate |
| downtime در deploy | restart طولانی | blue-green یا zero-downtime (جلسهٔ ۴۷) |

## بهترین Practices
- [ ] SSH key اختصاصی برای deploy (نه password)
- [ ] `ssh-keyscan` برای known_hosts
- [ ] health check با retry
- [ ] rollback خودکار روی failure
- [ ] deploy key least-privilege (فقط rsync+restart)
- [ ] environment protection برای production

## جمع‌بندی

Deploy روی VPS با SSH و rollback خودکار را ساختید — پایهٔ deployment واقعی.

**جلسهٔ بعدی:** session-45 — Deploy روی Vercel و Containerها

## لینک‌های مرتبط
- session-30 — bash deploy scripts
- session-47 — deployment strategies (zero-downtime)
- `dotnet/19-devops-cloud` — Azure deployment
