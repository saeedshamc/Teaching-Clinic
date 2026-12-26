# راه‌حل تمرین‌های جلسهٔ ۳۸

```yaml
mr-only:
  rules:
    - if: $CI_PIPELINE_SOURCE == "merge_request_event"
      when: manual
    - when: never
```
