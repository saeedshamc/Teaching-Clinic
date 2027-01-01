# Part 1 — Web Servers (۱۲۰ جلسه، ۱۰ فاز)

دورهٔ جامع وب‌سرورها: IIS، Nginx، Caddy، Apache HTTP Server و Apache Tomcat — از صفر تا production.

این Part 1 از curriculum بزرگ‌تر DevOps است؛ Partهای بعدی جداگانه اضافه می‌شوند.

هر جلسه: تئوری گام‌به‌گام + لاب واقعی و تست‌شده (Docker/VM) + تمرین + راه‌حل + پروژه.

**قوانین مهم:**
- محتوای آموزشی فارسی؛ کانفیگ، کد، کامیت‌ها انگلیسی.
- همهٔ لاب‌ها در container/VM ایزوله — هرگز public expose نمی‌شوند.
- سرتیفیکیت‌ها فقط self-signed/mkcert/test — هرگز commit نمی‌شوند.
- هر جلسه یک کامیت Conventional جداگانه + push.

## نقشهٔ کامل دوره

### فاز ۱ — Setup + Fundamentals

| # | جلسه | توضیح |
|---|---|---|
| 1 | lab-safety-and-tools | لاب‌ها چگونه‌اند، Docker/WSL2، قوانین امنیتی |
| 2 | lab-environments | محیط Linux/Windows، ابزارها (curl/openssl/mkcert/jq/wrk/k6/testssl)، DNS محلی |
| 3 | git-workflow-conventions | git config، repo، .gitignore، قراردادهای cert و lab |
| 4 | http-protocol-deep | HTTP/1.1 عمیق: methodها، headerها، status codeها |
| 5 | http2-http3-quic | HTTP/2 multiplexing و HTTP/3 روی QUIC |
| 6 | tcp-ports-sockets-keepalive | TCP handshake، portها، socketها، keep-alive |
| 7 | tls-pki-certificates | سرتیفیکیت، chain، SAN، SNI، OCSP، HSTS، Let's Encrypt/ACME |
| 8 | dns-for-web-hosting | A/AAAA/CNAME، TTL، propagation برای وب‌سایت |
| 9 | proxy-types-cdn | forward/reverse proxy، load balancer، CDN |
| 10 | concurrency-models | prefork، threaded، event-driven، worker pool |
| 11 | static-vs-dynamic-serving | CGI، FastCGI، WSGI/ASGI، servlet |
| 12 | vhosts-logs-metrics | virtual hosting، access/error log، metrics پایه |
| 13 | benchmarking-security-baseline | wrk/k6/hey/ab و خواندن نتیجه + baseline امنیتی |

### فاز ۲ — Nginx I

| # | جلسه | توضیح |
|---|---|---|
| 14 | nginx-architecture | معماری master/worker و event loop |
| 15 | nginx-installation | نصب از repo رسمی و از source |
| 16 | nginx-config-syntax | ساختار کانفیگ: main/events/http/server/location |
| 17 | nginx-server-location-matching | الگوی server/location و precedence |
| 18 | nginx-static-content | static content، try_files، return، rewrite |
| 19 | nginx-reverse-proxy | reverse proxy، headerها، timeoutها |
| 20 | nginx-proxy-advanced | buffering، WebSocket، gRPC |
| 21 | nginx-upstreams-lb | upstream، الگوریتم‌های LB، passive health check، keepalive |
| 22 | nginx-caching | proxy_cache، FastCGI cache، microcaching، purge |
| 23 | nginx-app-backends | PHP-FPM، Gunicorn/uWSGI، Node.js |
| 24 | nginx-tls-fundamentals | TLS در nginx: protocolها، cipherها |
| 25 | nginx-tls-hardening | OCSP stapling، HSTS، session ticket، Let's Encrypt |

### فاز ۳ — Nginx II

| # | جلسه | توضیح |
|---|---|---|
| 26 | nginx-http2-http3 | HTTP/2 و HTTP/3 در nginx |
| 27 | nginx-compression | gzip و Brotli |
| 28 | nginx-rate-limiting | limit_req و limit_conn |
| 29 | nginx-auth-access-control | basic auth، auth_request، map، geo |
| 30 | nginx-logging-status | log format، JSON log، stub_status |
| 31 | nginx-security-hardening | security headers، hardening، «if is evil» |
| 32 | nginx-stream-module | پروکسی TCP/UDP با stream module |
| 33 | nginx-dynamic-modules-openresty | dynamic modules و مقدمهٔ OpenResty/Lua |
| 34 | nginx-performance-tuning | worker_processes، bufferها، tuning |
| 35 | nginx-zero-downtime | reload بدون downtime و upgrade |
| 36 | nginx-troubleshooting-ingress | methodology دیباگ، Kubernetes Ingress، nginx Plus |

### فاز ۴ — Apache I

| # | جلسه | توضیح |
|---|---|---|
| 37 | apache-architecture-mpms | معماری و MPMها: prefork/worker/event |
| 38 | apache-installation | نصب روی Linux و Windows |
| 39 | apache-config-layout | httpd.conf، conf.d، sites-enabled و htaccess |
| 40 | apache-virtual-hosts | VirtualHost و name/ip-based |
| 41 | apache-modules | سیستم moduleها در Apache |
| 42 | apache-mod-rewrite | mod_rewrite عمیق: regex، flagها، زنجیره |
| 43 | apache-mod-proxy | mod_proxy به‌عنوان reverse proxy |
| 44 | apache-proxy-balancer-fcgi | balancer و proxy_fcgi |
| 45 | apache-php-fpm-vs-mod-php | PHP-FPM در برابر mod_php |
| 46 | apache-mod-ssl | mod_ssl و TLS hardening |
| 47 | apache-mod-http2 | mod_http2 و پیکربندی HTTP/2 |

### فاز ۵ — Apache II

| # | جلسه | توضیح |
|---|---|---|
| 48 | apache-auth-access | basic/digest/LDAP/OpenID Connect و Require |
| 49 | apache-mod-security-crs | mod_security با OWASP CRS |
| 50 | apache-caching-compression | caching و compression در Apache |
| 51 | apache-logging | access/error log و custom format |
| 52 | apache-mod-wsgi | mod_wsgi برای Python |
| 53 | apache-cgi-legacy | CGI قدیمی و چرا منسوخ شد |
| 54 | apache-status-info | mod_status و info pages |
| 55 | apache-performance-tuning | tuning و MPM sizing |
| 56 | apache-security-hardening | hardening و container |
| 57 | apache-troubleshooting | روشology دیباگ Apache |

### فاز ۶ — Caddy

| # | جلسه | توضیح |
|---|---|---|
| 58 | caddy-philosophy-architecture | فلسفه و معماری Caddy |
| 59 | caddy-caddyfile-basics | ساختار Caddyfile |
| 60 | caddy-json-config | JSON config و adaptaion |
| 61 | caddy-automatic-https | HTTPS خودکار و ACME + Pebble برای لاب |
| 62 | caddy-file-server | file_server و browse |
| 63 | caddy-reverse-proxy-lb | reverse_proxy، load balancing، health check |
| 64 | caddy-matchers-ordering | matcherها، directive ordering |
| 65 | caddy-php-fastcgi | FastCGI برای PHP |
| 66 | caddy-encode-headers | encode و security headers |
| 67 | caddy-admin-api | Admin API و live reload |
| 68 | caddy-plugins-xcaddy | pluginها و xcaddy build |
| 69 | caddy-ops-http3-deploy | on-demand TLS، internal CA، systemd/Docker، HTTP/3 |

### فاز ۷ — Tomcat

| # | جلسه | توضیح |
|---|---|---|
| 70 | tomcat-servlet-concepts | Servlet/Jakarta EE و مفاهیم container |
| 71 | tomcat-architecture | Catalina، Coyote، Jasper |
| 72 | tomcat-installation-layout | نصب و ساختار دایرکتوری |
| 73 | tomcat-xml-config | server.xml، context.xml، web.xml |
| 74 | tomcat-connectors-ajp | connectorهای HTTP/1.1، HTTP/2 و AJP + Ghostcat |
| 75 | tomcat-deploying-apps | WAR، exploded app، context descriptor |
| 76 | tomcat-manager-security | Manager و Host Manager و امنیتشان |
| 77 | tomcat-virtual-hosts | virtual host در Tomcat |
| 78 | tomcat-jvm-tuning | heap، GC، thread pool |
| 79 | tomcat-sessions-clustering | session، clustering، persistence |
| 80 | tomcat-tls | TLS در Tomcat |
| 81 | tomcat-valves-filters | Valveها و Filterها |
| 82 | tomcat-realms-auth | Realm و auth: JDBC، JNDI، JAAS |
| 83 | tomcat-jndi-resources | JNDI resource و connection pool |
| 84 | tomcat-logging-jmx | logging و مانیتورینگ JMX |
| 85 | tomcat-hardening-proxy-spring | hardening، پشت Nginx/Caddy، Spring Boot embedded، container |

### فاز ۸ — IIS I

| # | جلسه | توضیح |
|---|---|---|
| 86 | iis-windows-architecture | معماری Windows: HTTP.sys، WAS، worker process، app pool |
| 87 | iis-installation-features | نصب IIS و featureها |
| 88 | iis-manager-basics | IIS Manager |
| 89 | iis-sites-bindings | sites، bindings، applications، virtual directories |
| 90 | iis-app-pools | app pool identity، recycling، isolation |
| 91 | iis-pipeline-handlers | handlerها، moduleها، integrated vs classic pipeline |
| 92 | iis-aspnetcore | ASP.NET Core: ANCM، in-process vs out-of-process |
| 93 | iis-aspnet-framework | ASP.NET Framework کلاسیک |
| 94 | iis-php-fastcgi | PHP روی IIS با FastCGI |
| 95 | iis-nodejs | Node.js روی IIS و iisnode قدیمی |

### فاز ۹ — IIS II

| # | جلسه | توضیح |
|---|---|---|
| 96 | iis-url-rewrite | URL Rewrite rules |
| 97 | iis-arr-proxy-lb | ARR به‌عنوان reverse proxy و load balancer |
| 98 | iis-auth-authz | authentication و authorization rules |
| 99 | iis-ssl-tls-sni | SSL/TLS، SNI، certificate management، ACME |
| 100 | iis-http2-caching | HTTP/2، compression، static content، output caching |
| 101 | iis-request-filtering | request filtering و security |
| 102 | iis-logging-freb | logging و Failed Request Tracing |
| 103 | iis-performance-tuning | performance tuning |
| 104 | iis-config-files | applicationHost.config، web.config، shared config |
| 105 | iis-automation-hardening | Web Deploy، PowerShell/appcmd automation، hardening، FTP، HA، containers |

### فاز ۱۰ — Comparison + Cross-cutting + Capstone

| # | جلسه | توضیح |
|---|---|---|
| 106 | server-feature-comparison | مقایسهٔ feature و معماری پنج سرور |
| 107 | when-to-choose-which | چه زمانی کدام سرور |
| 108 | multi-tier-patterns | الگوهای multi-tier: CDN→Nginx→Tomcat و… |
| 109 | migration-config-translation | مهاجرت و ترجمهٔ کانفیگ بین سرورها |
| 110 | cost-skills-decision-lab | هزینهٔ عملیاتی، مهارت تیم و decision lab |
| 111 | hardening-waf | hardening و WAF: ModSecurity/Coraza |
| 112 | lb-ha-keepalived | load balancing و HA: keepalived، health check، failover |
| 113 | perf-tuning-load-testing | tuning و load testing روی همهٔ سرورها |
| 114 | observability-prometheus | observability: logs، metrics، Prometheus، Grafana |
| 115 | containers-ingress | containerها و ingress concepts |
| 116 | automation-ansible | automation و configuration management با Ansible |
| 117 | capstone-multisite-platform | پلتفرم multi-site: Nginx + Apache + PHP-FPM + TLS + caching |
| 118 | capstone-java-tomcat | اپ Java روی دو instance تامکت پشت Nginx/Caddy با zero-downtime |
| 119 | capstone-iis-arr | اپ ASP.NET Core روی IIS با ARR و اتوماسیون PowerShell |
| 120 | capstone-benchmark-shootout | benchmark و hardening shootout هر پنج سرور با گزارش صادقانه |

## چک‌لیست فازها

- [ ] فاز 1 (1–13)
- [ ] فاز 2 (14–25)
- [ ] فاز 3 (26–36)
- [ ] فاز 4 (37–47)
- [ ] فاز 5 (48–57)
- [ ] فاز 6 (58–69)
- [ ] فاز 7 (70–85)
- [ ] فاز 8 (86–95)
- [ ] فاز 9 (96–105)
- [ ] فاز 10 (106–120)
