# راه‌حل تمرین‌های جلسهٔ ۳۴

```yaml
# package job
package:
  needs: test
  steps:
    - uses: actions/download-artifact@v4
      with: {pattern: 'dist-*', path: artifacts/}
    - run: tar -czf bundle.tgz artifacts/
    - uses: actions/upload-artifact@v4
      with: {name: bundle, path: bundle.tgz}
```

shard: `strategy.matrix.shard: [1/4,...]` و `npm test -- --shard=${{ matrix.shard }}`
