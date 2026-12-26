# راه‌حل‌ها — جلسهٔ ۱۱۹

۱. `$match: {date: {$gte: ..., $lte: ...}}` قبل از group.
۲. `$sort` + `$group` با `$push` → approximate median.
۳. `{$facet: {byStatus: [...], byDoctor: [...]}}`.
۴. boundaries + default bucket.
۵. `$graphLookup` با from/to/connectFromField.
۶. scheduled job → write to stats collection.
