# Supply chain security checklist

- [ ] actions pinned by SHA (not @v4)
- [ ] permissions: least-privilege per job
- [ ] OIDC for cloud auth (no long-lived keys)
- [ ] secrets in environment-scoped store
- [ ] image signing (cosign) for prod artifacts
- [ ] dependency review on PRs
- [ ] self-hosted runners only for trusted code
- [ ] branch protection on main
- [ ] Dependabot/Renovate for updates
- [ ] SBOM generation for releases
