# جلسهٔ ۴۰ — GitLab CI: Runners پیشرفته و Hidden Jobs

## اهداف یادگیری
- runner types: shared، group، specific
- tags برای routing jobها به runner مناسب
- docker/kubernetes/shell executors
- hidden jobs، DAG با `needs:`، parallelism

## پیش‌نیازها
- session-38، 39

## مدت پیشنهادی: ۷۰ دقیقه

## مبحث ۱ — runnerها در GitLab

| نوع | دسترسی |
|---|---|
| **shared** | همهٔ پروژه‌های gitlab.com |
| **group** | همهٔ پروژه‌های یک group |
| **specific/project** | فقط یک پروژه |

runner با tagها مشخص می‌شود که چه jobهایی را بگیرد:

```yaml
test:
  tags: [docker, node]
  # فقط runnerهایی که این tagها را دارند job را می‌گیرند
```

## مبحث ۲ — executors

```toml
# config.toml runner
[[runners]]
  executor = "docker"
  [runners.docker]
    image = "alpine:latest"
    privileged = false
    volumes = ["/cache"]
```

| executor | چه زمانی |
|---|---|
| docker | isolation خوب، image per job — **پیشنهادی** |
| kubernetes | scale بالا، cluster |
| shell | ساده ولی بدون isolation — فقط trusted |
| docker+machine | auto-scaling روی cloud |

## مبحث ۳ — DAG با needs

GitLab 14.2+ از `needs:` پشتیبانی می‌کند — دیگر لزوماً stage-based نیست:

```yaml
stages: [build, test, deploy]

build-a: {stage: build, script: [echo a]}
build-b: {stage: build, script: [echo b]}

test-a:
  stage: test
  needs: [build-a]        # فقط به build-a وابسته، نه کل stage
  script: [echo test-a]

test-b:
  stage: test
  needs: [build-b]
  script: [echo test-b]
```

این یعنی test-a می‌تواند قبل از build-b تمام شود — **parallelism واقعی**.

## مبحث ۴ — parallelism و resource groups

```yaml
deploy:
  resource_group: production   # فقط یک job در این گروه همزمان
```

`resource_group` برای جلوگیری از deploy همزمان روی همان محیط.

## مبحث ۵ — hidden jobs و templates

```yaml
.node-template: &node
  image: node:22
  cache: {key: $CI_COMMIT_REF_SLUG, paths: [node_modules/]}

test-a:
  <<: *node
  script: [npm test -- --grep a]
```

یا `extends` (جلسهٔ قبل). Hidden jobs با `.` شروع می‌شوند و اجرا نمی‌شوند.

## مبحث ۶ — پیاده‌سازی

`src/.gitlab-ci.yml` — pipeline با needs DAG + tags + resource_group.
`src/runner-config.toml` — نمونه config runner.
`src/gitlab_lint.py` — reuse از session-38 (گسترش برای needs).

## کد
- pipeline کامل + runner config + validator

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| job pending ابدی | tag mismatch | tagهای runner را چک کنید |
| docker executor fail | image pull | image public یا credentials |
| needs cycle | A needs B needs A | DAG را acyclic نگه دارید |
| resource_group deadlock | دو job منتظر هم | groupها را partition کنید |
| cache در k8s executor | volume mount | cache config درست |

## بهترین Practices
- [ ] tags دقیق برای job routing
- [ ] docker executor برای isolation
- [ ] `needs:` برای DAG به‌جای stage-only
- [ ] resource_group برای deploymutex
- [ ] hidden jobs برای DRY

## جمع‌بندی

Runnerها و DAG را پوشش دادید — GitLab CI حالا برای scale آماده است.

**جلسهٔ بعدی:** session-41 — Docker Images و Registries

## لینک‌های مرتبط
- session-38/39 — GitLab basics
- session-44 — deploy روی VPS با SSH
