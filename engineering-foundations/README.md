# Engineering Foundations — دورهٔ جامع مهندسی

دوره‌ای ۲۰۰ جلسه‌ای، ۱۲ فازه، هفت‌گانهٔ مهندسی: Linux و Server Administration، CI/CD، DSA، طراحی API و REST، NoSQL و Caching، امنیت وب و سایبری، و SEO و Performance وب.

هر جلسه: تئوری گام‌به‌گام + پیاده‌سازی واقعی و تست‌شده + تمرین (آسان/متوسط/سخت) + راه‌حل + پروژهٔ کوچک.

**قوانین مهم:**
- همهٔ محتوای آموزشی فارسی؛ کد و کامیت‌ها انگلیسی.
- labهای Linux فقط داخل container/VM — هرگز روی سیستم اصلی.
- هیچ secret واقعی در repo نیست — فقط `.env.example`.
- هر جلسه یک کامیت Conventional جداگانه + push.

## دوره‌های مرتبط در همین repo (cross-link)

- `Bash/` — دورهٔ Bash/Shell مستقل (مبانی shell اینجا عمیق‌تر می‌شود)
- `Docker/` — دورهٔ Docker مستقل
- `Network/` — مبانی شبکه
- `Git/` — دورهٔ Git
- `Django/` — فریم‌ورک Django (برای API sessionها مرجع است)
- `nextjs/` — فریم‌ورک Next.js (برای API route handlers و SEO مرجع است)
- `dotnet/19-devops-cloud/` — DevOps برای .NET
- `android-kotlin-compose/27-publishing-and-cicd/` — CI/CD اندروید
- `SQL/` — پایگاه‌داده‌های رابطه‌ای


> ✅ **دوره کامل شد** — هر ۲۰۰ جلسه در ۱۲ فاز و ۹ ماژول تحویل و verify شد.

## فاز ۱ — Setup + Linux I (جلسات ۱–۱۵)

### 00-setup
| # | جلسه | توضیح |
|---|---|---|
| ۱ | lab-environment | راه‌اندازی lab: Git، Editor، Docker، WSL2، VM/container + قانون امنیت |
| ۲ | install-python-node-tools | نصب Python، Node LTS، curl/httpie/jq + اولین lab container |
| ۳ | git-repo-conventions | Git config، ساخت repo، اتصال GitHub، gitignore، ساختار دوره |

### 01-linux-server-admin (بخش اول)
| # | جلسه | توضیح |
|---|---|---|
| ۴ | shell-basics | Command line، navigation، redirection، man/help، bash prompt |
| ۵ | filesystem-hierarchy | FHS لینوکس، inode، symlink، mount concepts |
| ۶ | text-tools-grep-sed-awk | grep/sed/awk با مثال‌های واقعی روی log |
| ۷ | find-xargs-pipes | find، xargs، pipe chaining، tee |
| ۸ | users-groups | useradd/usermod، /etc/passwd، groups، su/sudo intro |
| ۹ | permissions-ownership | chmod/chown/chgrp، numeric vs symbolic، umask |
| ۱۰ | acl-advanced-permissions | setfacl/getfacl، default ACL، mask |
| ۱۱ | sudo-privilege | sudoers، visudo، sudo -l، best practices |
| ۱۲ | package-management | apt و dnf، update/upgrade/install/remove، repositories |
| ۱۳ | processes-signals | ps/top/htop، kill signals، nice/renice، background jobs |
| ۱۴ | cron-systemd-timers | cron syntax، systemd timers، scheduling jobs |
| ۱۵ | systemd-services-part1 | unit files، service basics، systemctl lifecycle |

## فاز ۲ — Linux II (جلسات ۱۶–۳۰)

| # | جلسه | توضیح |
|---|---|---|
| ۱۶ | systemd-services-part2 | hardening، dependencies، watchdog، journal integration |
| ۱۷ | journald-logrotate | journalctl، structured logs، logrotate config |
| ۱۸ | disk-storage | df/du، partitions، LVM overview، filesystem types |
| ۱۹ | networking-fundamentals | IP، interfaces، ip/ss commands، DNS basics |
| ۲۰ | routing-dns-tcpdump | ip route، dig/nslookup، tcpdump packet capture |
| ۲۱ | ssh-keys-config | key auth، ssh config، agent، known_hosts |
| ۲۲ | ssh-hardening | sshd_config hardening، disable password auth، AllowUsers |
| ۲۳ | ssh-tunnels-jump-fail2ban | port forwarding، ProxyJump، fail2ban setup |
| ۲۴ | firewalls-ufw-nftables | ufw و nftables، rules، zones، default policies |
| ۲۵ | nginx-static-reverse-proxy | nginx install، server blocks، proxy_pass، static hosting |
| ۲۶ | nginx-advanced | load balancing، caching، gzip/brotli، rate limiting، HTTP/2 |
| ۲۷ | tls-certbot | Let's Encrypt، certbot، renewal، HTTPS config |
| ۲۸ | monitoring-basics | node_exporter + Prometheus + Grafana docker stack |
| ۲۹ | backups-restore | rsync/backup scripts، 3-2-1 rule، test restore |
| ۳۰ | bash-scripting-deploy | idempotent bash scripts، deploy Node/Python/Docker apps |

## فاز ۳ — CI/CD (جلسات ۳۱–۵۰)

| # | جلسه | توضیح |
|---|---|---|
| ۳۱ | cicd-concepts | CI/CD anatomy، pipeline stages، why automation |
| ۳۲ | git-branching-trunk-based | branching strategies، trunk-based، conventional commits |
| ۳۳ | gha-workflows-basics | workflow syntax، jobs، steps، triggers |
| ۳۴ | gha-matrix-cache-artifacts | matrix builds، caching، artifact upload/download |
| ۳۵ | gha-secrets-environments | secrets، environments، variables، protection rules |
| ۳۶ | gha-reusable-composite | reusable workflows، composite actions، DRY pipelines |
| ۳۷ | gha-self-hosted-runners | self-hosted runner setup، security، labels |
| ۳۸ | gitlab-ci-basics | .gitlab-ci.yml، stages، rules، artifacts |
| ۳۹ | gitlab-ci-cache-env-includes | cache، environments، include templates |
| ۴۰ | gitlab-ci-runners-advanced | runners، tags، docker executor، hidden jobs |
| ۴۱ | docker-images-registries | build/push images، GHCR/Docker Hub، tagging |
| ۴۲ | test-lint-pipelines | test/lint stages، coverage، quality gates |
| ۴۳ | security-scanning-pipelines | SAST، dependency scanning، secret scanning |
| ۴۴ | deploy-vps-ssh | deploy over SSH، rsync، health checks، rollback step |
| ۴۵ | deploy-vercel-containers | Vercel deploy، container deploy targets |
| ۴۶ | release-automation | semantic versioning، changelogs، tags، releases |
| ۴۷ | deployment-strategies | rolling، blue-green، canary |
| ۴۸ | rollbacks | rollback strategies، database-safe rollbacks |
| ۴۹ | pipeline-security | least-privilege tokens، OIDC، supply chain security |
| ۵۰ | pipeline-performance-iac | caching strategies، monorepo pipelines، IaC intro |

## فاز ۴ — DSA I (جلسات ۵۱–۷۰)

| # | جلسه | توضیح |
|---|---|---|
| ۵۱ | complexity-big-o | Big-O analysis، time/space، amortized |
| ۵۲ | arrays-strings-basics | array/string ops، in-place techniques |
| ۵۳ | two-pointers | pair sum، palindrome، container water |
| ۵۴ | sliding-window | fixed/variable window patterns |
| ۵۵ | hashing-techniques | hash maps، frequency counting، prefix sums |
| ۵۶ | linked-lists | singly/doubly، reversal، cycle detection |
| ۵۷ | stacks | stack ops، monotonic stack، applications |
| ۵۸ | queues-deques | queue، deque، circular buffer، priority intro |
| ۵۹ | recursion-basics | base case، call stack، tree recursion |
| ۶۰ | divide-conquer | merge sort intro، quicksort intro، master theorem |
| ۶۱ | sorting-basic | bubble، selection، insertion + analysis |
| ۶۲ | sorting-merge-quick | merge sort، quicksort deep dive |
| ۶۳ | sorting-advanced | heap sort، counting، radix، stability |
| ۶۴ | searching | linear، binary search، rotated variants |
| ۶۵ | binary-search-variants | lower/upper bound، answer-space search |
| ۶۶ | trees-traversal-bst | tree traversals، BST properties، validation |
| ۶۷ | bst-operations | insert/delete/search، successor/predecessor |
| ۶۸ | balanced-trees | AVL، red-black، rotations overview |
| ۶۹ | heaps-priority-queues | binary heap، heapify، k-largest problems |
| ۷۰ | tries | trie structure، autocomplete، word search |

## فاز ۵ — DSA II (جلسات ۷۱–۹۰)

| # | جلسه | توضیح |
|---|---|---|
| ۷۱ | graphs-intro | representations، terminology، real-world graphs |
| ۷۲ | bfs | breadth-first search، shortest path unweighted |
| ۷۳ | dfs | depth-first search، cycle detection، topo preview |
| ۷۴ | topological-sort | Kahn's algorithm، DFS topo، dependency resolution |
| ۷۵ | shortest-paths | Dijkstra، Bellman-Ford، negative weights |
| ۷۶ | minimum-spanning-trees | Kruskal، Prim |
| ۷۷ | union-find | disjoint sets، path compression، union by rank |
| ۷۸ | dp-intro-memoization | memoization vs tabulation، overlapping subproblems |
| ۷۹ | dp-knapsack | 0/1 knapsack، space optimization |
| ۸۰ | dp-classic-1 | climbing stairs، house robber، coin change |
| ۸۱ | dp-classic-2 | LCS، edit distance، LIS variants |
| ۸۲ | dp-interval-bitmask | interval DP، bitmask DP، parent pointers |
| ۸۳ | greedy | greedy choice property، activity selection، Huffman |
| ۸۴ | backtracking-intro | permutations/subsets، pruning، state space |
| ۸۵ | backtracking-patterns | N-queens، sudoku، combination sum |
| ۸۶ | bit-manipulation | bit ops، tricks، bitmask enumeration |
| ۸۷ | intervals-problems | merge، insert، sweep line |
| ۸۸ | segment-trees | range queries، lazy propagation intro |
| ۸۹ | fenwick-trees | BIT/Fenwick، prefix sums، frequency updates |
| ۹۰ | advanced-structures-interview | LRU cache، bloom filters، problem-solving patterns، interview sets |

## فاز ۶ — API Design & REST (جلسات ۹۱–۱۱۴)

| # | جلسه | توضیح |
|---|---|---|
| ۹۱ | http-methods-status-headers | HTTP deep dive I: methods، idempotency، headers، status codes |
| ۹۲ | http-caching-negotiation | caching headers، ETag/Last-Modified، content negotiation، CORS intro |
| ۹۳ | cors-done-right | CORS protocol، preflight، credentials، common misconfigs |
| ۹۴ | rest-principles-modeling | REST constraints، resources، HATEOAS intro، Richardson maturity |
| ۹۵ | url-design | naming، pluralization، nesting limits، actions vs resources |
| ۹۶ | api-versioning | URI/header/media-type versioning، deprecation strategy |
| ۹۷ | pagination | offset vs cursor، page size limits، total counts |
| ۹۸ | filtering-sorting-search | query params design، whitelisting، search patterns |
| ۹۹ | error-format-problem-details | RFC 9457 problem+json، error codes، consistency |
| ۱۰۰ | idempotency-retries | idempotency keys، safe retries، exponential backoff |
| ۱۰۱ | bulk-operations | batch endpoints، partial success، async bulk jobs |
| ۱۰۲ | file-upload | multipart، streaming، validation، virus scan hooks |
| ۱۰۳ | long-running-webhooks | async jobs، webhook design، signatures، retries |
| ۱۰۴ | openapi-design-first | OpenAPI 3.x، design-first workflow، linting |
| ۱۰۵ | openapi-code-first-docs | code-first generation، Swagger UI، versioning specs |
| ۱۰۶ | api-authn-authz | API keys، OAuth2 client credentials، scopes، JWT for APIs |
| ۱۰۷ | rate-limiting-throttling | token bucket، sliding window، 429 design، quotas |
| ۱۰۸ | api-caching-etags | HTTP caching for APIs، ETags، cache invalidation |
| ۱۰۹ | validation | request validation، schema validation، sanitization |
| ۱۱۰ | api-testing | unit/integration/contract testing، test pyramid for APIs |
| ۱۱۱ | mocking-contract | mocks، stubs، contract testing، Pact intro |
| ۱۱۲ | drf-implementation | Django REST Framework: models، serializers، viewsets، routers |
| ۱۱۳ | nextjs-route-handlers | Next.js Route Handlers پیاده‌سازی همان API + مقایسه با DRF |
| ۱۱۴ | api-ecosystem-ops | GraphQL/gRPC/WebSocket/SSE، gateways، observability، deprecation |

## فاز ۷ — NoSQL & Cache (جلسات ۱۱۵–۱۳۴)

| # | جلسه | توضیح |
|---|---|---|
| ۱۱۵ | sql-vs-nosql | decision framework، CAP، use cases هر دو |
| ۱۱۶ | mongodb-crud | documents، CRUD، BSON، drivers intro |
| ۱۱۷ | mongodb-schema-design | modeling patterns: embed vs reference، denormalization |
| ۱۱۸ | mongodb-indexes | index types، compound، covered queries، explain() |
| ۱۱۹ | mongodb-aggregation | aggregation pipeline، $match/$group/$lookup، indexes use |
| ۱۲۰ | mongodb-transactions-replica | multi-doc transactions، replica sets، read concerns |
| ۱۲۱ | mongodb-performance-backups | profiling، performance patterns، mongodump/restore |
| ۱۲۲ | redis-data-types | strings، lists، sets، hashes، sorted sets، streams intro |
| ۱۲۳ | redis-ttl-expiration | EXPIRE، TTL strategies، lazy/active expiration |
| ۱۲۴ | caching-patterns | cache-aside، write-through، write-behind، refresh-ahead |
| ۱۲۵ | cache-invalidation | invalidation strategies، stampede، dogpile، jitter |
| ۱۲۶ | redis-pubsub-streams | pub/sub، consumer groups، streams XADD/XREAD |
| ۱۲۷ | rate-limiting-redis | token bucket/sliding window با Redis، quotas |
| ۱۲۸ | distributed-locks | SET NX PX، Redlock، fencing tokens، pitfalls |
| ۱۲۹ | sessions-redis | session storage، cookie vs server-side، race conditions |
| ۱۳۰ | redis-persistence | RDB vs AOF، hybrid، rewrite، durability trade-offs |
| ۱۳۱ | replication-cluster | replication، sentinel، cluster shards، resharding |
| ۱۳۲ | eviction-memory | maxmemory policies، LRU/LFU، memory optimization |
| ۱۳۳ | integration-django-nextjs | اتصال Mongo/Redis به Django و Next.js — مقایسه الگوها |
| ۱۳۴ | caching-layers-consistency | browser→CDN→app→DB layers، consistency trade-offs، monitoring/failure |

## فاز ۸ — Web Security I (جلسات ۱۳۵–۱۴۹)

| # | جلسه | توضیح |
|---|---|---|
| ۱۳۵ | security-fundamentals-threat-modeling | CIA، threat modeling (STRIDE)، attack surface |
| ۱۳۶ | owasp-top10-overview | OWASP Top 10 2021، risk rating، mapping به app |
| ۱۳۷ | broken-access-control-insecure-design | IDOR/BOLA، privilege escalation، design flaws |
| ۱۳۸ | crypto-failures | weak crypto، TLS misconfig، secrets in code |
| ۱۳۹ | injection-sql-nosql-cmd | SQL/NoSQL/command injection، parameterized queries |
| ۱۴۰ | misconfiguration-vulnerable-components | security headers، default creds، dependency risks |
| ۱۴۱ | auth-failures-integrity | brute force، session fixation، deserialization، CI/CD integrity |
| ۱۴۲ | logging-ssrf | logging failures، SSRF mechanics |
| ۱۴۳ | owasp-api-top10 | API Security Top 10 2023، broken object/function-level auth |
| ۱۴۴ | secure-sdlc | shift-left security، threat modeling in SDLC، gates |
| ۱۴۵ | input-validation-output-encoding | validation layers، context-aware encoding |
| ۱۴۶ | xss-deep-dive | reflected/stored/DOM XSS، CSP intro، sanitization |
| ۱۴۷ | csrf-defenses | CSRF mechanics، SameSite cookies، tokens، double-submit |
| ۱۴۸ | ssrf-defenses | SSRF prevention: allowlists، egress control، metadata protection |
| ۱۴۹ | file-upload-security | upload validation، content sniffing، storage isolation |

## فاز ۹ — Web Security II (جلسات ۱۵۰–۱۶۴)

| # | جلسه | توضیح |
|---|---|---|
| ۱۵۰ | password-hashing | Argon2id/bcrypt/scrypt، salting، pepper، timing attacks |
| ۱۵۱ | sessions-vs-tokens-cookies | session management، cookie flags (HttpOnly/Secure/SameSite) |
| ۱۵۲ | jwt-structure-signing | JWT anatomy، HS256/RS256، alg confusion، validation |
| ۱۵۳ | jwt-refresh-revocation | refresh tokens، rotation، revocation lists، jti |
| ۱۵۴ | otp-2fa-totp | TOTP (RFC 6238)، SMS/email OTP risks، backup codes |
| ۱۵۵ | oauth2-oidc | OAuth2 flows، OIDC، PKCE، state/nonce |
| ۱۵۶ | rbac-abac | role-based vs attribute-based، policy engines |
| ۱۵۷ | api-keys-scopes-abuse | API key management، scopes، quota abuse prevention |
| ۱۵۸ | security-headers-csp | CSP directives، HSTS، X-Frame-Options، Permissions-Policy |
| ۱۵۹ | cors-tls-https | CORS done right، TLS versions، HTTPS everywhere، HSTS preload |
| ۱۶۰ | secrets-management | secret stores، rotation، .env pitfalls، Vault intro |
| ۱۶۱ | supply-chain-security | dependency confusion، typosquatting، lockfiles، SBOM |
| ۱۶۲ | logging-incident-response | security logging، SIEM intro، IR playbook، forensics basics |
| ۱۶۳ | container-server-hardening | container security، CIS benchmarks، server hardening checklist |
| ۱۶۴ | security-testing-disclosure | SAST/DAST tools، OWASP ZAP، pentest ethics، responsible disclosure |

## فاز ۱۰ — SEO & Performance I (جلسات ۱۶۵–۱۷۹)

| # | جلسه | توضیح |
|---|---|---|
| ۱۶۵ | search-engines-101 | crawl/render/index pipeline، bots، JS rendering |
| ۱۶۶ | robots-meta | robots.txt، meta robots، x-robots-tag |
| ۱۶۷ | xml-sitemaps | sitemap protocol، generation، indexing hints |
| ۱۶۸ | canonical-duplicates | canonical tags، duplicate content، parameter handling |
| ۱۶۹ | status-codes-redirects | 301/302/307/308، redirect chains، soft 404s |
| ۱۷۰ | pagination-faceted-nav | rel=next/prev، infinite scroll SEO، facet handling |
| ۱۷۱ | site-architecture-linking | silo structure، internal linking، orphan pages |
| ۱۷۲ | onpage-elements | title/meta/headings/alt — best practices |
| ۱۷۳ | structured-data-intro | Schema.org، JSON-LD، validation tools |
| ۱۷۴ | schema-article-product | Article/BlogPosting، Product/Offer markup |
| ۱۷۵ | schema-org-localbusiness | Organization، LocalBusiness، sameAs، knowledge panel |
| ۱۷۶ | schema-faq-breadcrumb | FAQPage، BreadcrumbList، rich results eligibility |
| ۱۷۷ | core-web-vitals-overview | LCP/INP/CLS تعریف، measurement (lab vs field) |
| ۱۷۸ | lcp-fixes | LCP element identification، preload، image optimization |
| ۱۷۹ | inp-cls-fixes | INP: JS blocking، long tasks؛ CLS: layout shifts، dimensions |

## فاز ۱۱ — SEO & Performance II (جلسات ۱۸۰–۱۹۴)

| # | جلسه | توضیح |
|---|---|---|
| ۱۸۰ | image-optimization | formats (WebP/AVIF)، srcset، lazy loading، dimensions |
| ۱۸۱ | font-js-css-optimization | font loading (FOUT/FOIT)، code splitting، critical CSS |
| ۱۸۲ | caching-cdn | HTTP caching، CDN concepts، cache keys، invalidation |
| ۱۸۳ | rendering-strategies-seo | SSR/SSG/ISR/CSR — SEO implications of each |
| ۱۸۴ | javascript-seo-hydration | JS rendering pitfalls، dynamic rendering، hydration cost |
| ۱۸۵ | nextjs-metadata-api | Next.js Metadata API، OG tags، generateMetadata |
| ۱۸۶ | nextjs-sitemaps-og | app sitemap.ts، robots.ts، dynamic OG images |
| ۱۸۷ | multilingual-seo-rtl | hreflang، x-default، Persian/RTL SEO considerations |
| ۱۸۸ | site-migrations-redirects | migration planning، redirect maps، 410 vs 301، monitoring |
| ۱۸۹ | log-file-analysis | log parsing، bot traffic، crawl stats، Python analysis script |
| ۱۹۰ | search-console-analytics | GSC setup، coverage reports، GA4 events، indexing requests |
| ۱۹۱ | lighthouse-webpagetest | Lighthouse audits، WebPageTest، lab vs field data honesty |
| ۱۹۲ | performance-budgets-ci | budgets، Lighthouse CI، bundle size checks in pipeline |
| ۱۹۳ | mobile-accessibility-ranking | mobile-first indexing، Core Web Vitals mobile، a11y ranking |
| ۱۹۴ | seo-audit-report | end-to-end audit methodology، report template، prioritization |

## فاز ۱۲ — Capstone (جلسات ۱۹۵–۲۰۰)

| # | جلسه | توضیح |
|---|---|---|
| ۱۹۵ | capstone-architecture-api | طراحی کامل full-stack system: Next.js + Django REST + DBs |
| ۱۹۶ | capstone-data-cache | MongoDB/Redis/PostgreSQL لایهٔ داده + caching strategy |
| ۱۹۷ | capstone-server-deploy | VPS deployment: Nginx + TLS + systemd + Docker |
| ۱۹۸ | capstone-cicd | pipeline کامل: test→build→scan→deploy→rollback |
| ۱۹۹ | capstone-security-review | security audit کامل + fix + evidence |
| ۲۰۰ | capstone-seo-performance | Lighthouse before/after، SEO audit، final report |

## چک‌لیست فازها

- [x] فاز ۱ (۱–۱۵)
- [x] فاز ۲ (۱۶–۳۰)
- [x] فاز ۳ (۳۱–۵۰)
- [x] فاز ۴ (۵۱–۷۰)
- [x] فاز ۵ (۷۱–۹۰)
- [x] فاز ۶ (۹۱–۱۱۴)
- [x] فاز ۷ (۱۱۵–۱۳۴)
- [x] فاز ۸ (۱۳۵–۱۴۹)
- [x] فاز ۹ (۱۵۰–۱۶۴)
- [x] فاز ۱۰ (۱۶۵–۱۷۹)
- [x] فاز ۱۱ (۱۸۰–۱۹۴)
- [x] فاز ۱۲ (۱۹۵–۲۰۰)
