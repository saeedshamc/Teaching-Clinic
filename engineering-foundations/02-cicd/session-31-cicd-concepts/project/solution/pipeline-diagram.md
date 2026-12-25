# Pipeline anatomy — CI/CD concepts

## CI (Continuous Integration)
Every push/PR → build + test + lint automatically.

## CD (Continuous Delivery)
After CI passes → artifact ready to deploy manually.

## CD (Continuous Deployment)
After CI passes → auto-deploy to production.

## Pipeline stages
```
commit → lint → test → build → security scan → package → deploy → verify
         └──── CI ────┘              └──────── CD ────────┘
```

## Feedback loop speed
- lint: seconds
- unit tests: minutes
- integration: ~10 min
- deploy: minutes
- full pipeline target: <15 min
