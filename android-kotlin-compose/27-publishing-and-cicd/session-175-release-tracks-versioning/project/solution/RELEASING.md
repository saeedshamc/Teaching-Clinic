# Releasing

1. Update `version.properties` (versionCode+1, versionName per semver)
2. `./gradlew :app:bundleRelease`
3. Upload to Internal track → smoke test
4. Promote to Closed → beta users
5. Staged rollout to Production: 1% → 10% → 50% → 100%
6. Monitor crash-free rate in Play Console / Crashlytics
7. Rollback: halt rollout + hotfix if needed
