# راه‌حل تمرین‌های جلسهٔ ۳۹

```yaml
deploy-prod:
  environment: {name: production}
  rules:
    - if: $CI_COMMIT_TAG
      when: manual
```
