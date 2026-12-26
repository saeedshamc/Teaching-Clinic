# جلسهٔ ۵۰ — Pipeline Performance و Infrastructure as Code (پایان فاز ۳)

## اهداف یادگیری
- pipeline performance: caching، parallelism، sharding
- monorepo pipelines: affected-only builds
- introduction به IaC: Terraform و Ansible
- و optimization

## پیش‌نیازها
- همهٔ جلسات ۳۱-۴۹

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — چرا pipeline کند می‌شود؟

| علت | مثال | راه‌حل |
|---|---|---|
| dependency install | npm ci هر بار | cache |
| sequential jobs | test بعد build بعد deploy | parallel + needs |
| full test suite | ۵۰۰۰ test روی هر PR | sharding + affected-only |
| large artifacts | upload/download بزرگ | compression، S3 |
| cold runners | VM جدید هر بار | self-hosted warm |

## مبحث ۲ — caching عمیق‌تر

```yaml
# package manager cache
- uses: actions/cache@v4
  with:
    path: |
      ~/.npm
      ~/.cache/pip
      ~/.cargo/registry
    key: deps-${{ hashFiles('**/package-lock.json', '**/requirements.txt') }}
    restore-keys: deps-
```

`restore-keys` = partial match — حتی اگر lock تغییر کرد، cache قبلی restore می‌شود.

## مبحث ۳ — parallelism و sharding

```yaml
strategy:
  matrix:
    shard: [1/4, 2/4, 3/4, 4/4]
steps:
  - run: npm test -- --shard=${{ matrix.shard }}
```

یا با test splitting tools (jest --shard، pytest-xdist).

## مبحث ۴ — monorepo pipelines

برای monorepo (مثلاً `apps/web`، `apps/api`، `packages/shared`):

```yaml
# فقط وقتی فایل‌های مرتبط تغییر کردند
web:
  if: github.event_name == 'pull_request' && contains(github.event.pull_request.changed_files... )
```

یا با tools:
- **Nx affected** — `nx affected:test`
- **Turborepo** — `turbo run test --filter=...[HEAD^]`
- **GitHub paths filter** — `paths: ['apps/web/**']`

## مبحث ۵ — IaC introduction

Infrastructure as Code = تعریف infrastructure در code (نه manual).

### Terraform

```hcl
# main.tf
resource "aws_instance" "web" {
  ami           = "ami-12345"
  instance_type = "t3.micro"
  tags = {Name = "web"}
}
```

- declarative — desired state تعریف می‌کنید
- `terraform plan` → preview changes
- `terraform apply` → apply
- state file = source of truth

### Ansible

```yaml
# playbook.yml
- hosts: webservers
  tasks:
    - name: Install nginx
      apt: {name: nginx, state: present}
    - name: Start nginx
      service: {name: nginx, state: started}
```

- imperative-ish — step-by-step instructions
- agentless (SSH)
- idempotent tasks

### Kubernetes manifests (قبلاً دیدیم)

همان IaC برای containers.

## مبحث ۶ — پیاده‌سازی

`src/optimized-ci.yml` — workflow با caching عمیق + matrix shard + paths filter.
`src/terraform/main.tf` — نمونه Terraform برای VPS.
`src/ansible/playbook.yml` — نمونه Ansible برای nginx setup.
`src/perf-check.py` — تحلیل pipeline duration.

## کد
- optimized workflow + terraform + ansible + perf tool

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| cache size بزرگ | cache همه‌چیز | path filters برای cache |
| shard imbalance | test times متفاوت | sharding بر اساس duration |
| monorepo full build | paths filter نیست | paths یا nx affected |
| terraform state conflict | دو نفر apply | remote state backend |
| ansible not idempotent | task order | handlers + idempotent modules |

## بهترین Practices
- [ ] cache dependencies (نه build outputs)
- [ ] parallel jobs با needs DAG
- [ ] sharding برای test suite بزرگ
- [ ] paths filter برای monorepo
- [ ] IaC برای هر infrastructure جدید
- [ ] pipeline duration را track و alert کنید

## جمع‌بندی

فاز ۳ (CI/CD) کامل شد — از concepts تا GitHub Actions، GitLab CI، Docker، security، deploy، release، و IaC intro.

**فاز بعدی:** فاز ۴ — DSA I (جلسات ۵۱–۷۰)

## لینک‌های مرتبط
- همهٔ جلسات ۳۱-۴۹
- `dotnet/19-devops-cloud` — Azure pipelines
