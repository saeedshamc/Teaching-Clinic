# Self-hosted runner security checklist

- [ ] فقط repoهای private/trusted
- [ ] `--ephemeral` (runner بعد هر job unregister)
- [ ] runner در container/VM ایزوله
- [ ] network segmentation
- [ ] secrets minimization — فقط jobهای لازم
- [ ] monitoring + alerting روی runner
- [ ] auto-update روشن (مگر دلیل خاص)
- [ ] fork PRs → self-hosted runner ندهید (`if: github.event.pull_request.head.repo.full_name == github.repository`)
