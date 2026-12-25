# راه‌حل تمرین‌های جلسهٔ ۳

## آسان
```bash
bash src/git-setup.sh
bash src/commit-check.sh engineering-foundations/00-setup/session-01-lab-environment
```

## متوسط
```bash
git remote add origin git@github.com:you/repo.git   # یا https+token
git push -u origin main
# merge .gitignore-foundations به .gitignore ریشه — append-only
```

## سخت
`.git/hooks/pre-commit`:
```bash
#!/usr/bin/env bash
for d in $(git diff --cached --name-only | grep 'engineering-foundations/.*/session-' | cut -d/ -f1-3 | sort -u); do
  [ -d "$d" ] && bash engineering-foundations/00-setup/session-03-git-repo-conventions/src/commit-check.sh "$d"
done
```
`commit-msg` hook با regex: `^(feat|fix|chore|docs|test|refactor|perf|ci|build|style|revert)(\(.+\))?: .+`
