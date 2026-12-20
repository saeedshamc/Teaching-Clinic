# Releasing — Clinic App

## Versioning
- `version.properties` is the single source of truth
- versionCode: monotonically increasing integer
- versionName: semver (MAJOR.MINOR.PATCH)

## Flow
1. Feature → PR → CI (build+test+lint)
2. Merge to main → internal testing
n3. Tag vX.Y.Z → CI builds bundleRelease
4. Upload AAB to Play Internal → QA
5. Promote to Closed → staged rollout Production
6. Monitor Crashlytics → 100%

## Hotfix
- `git checkout -b hotfix/X.Y.Z vPREV` → fix → tag → CI auto-release

## Rollback
- Halt staged rollout in Play Console
- Or release previous versionCode+1 with old code
