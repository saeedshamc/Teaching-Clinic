# راه‌حل‌ها — جلسهٔ ۱۱۸

۱. `db.sessions.create_index("expires_at", expireAfterSeconds=0)`.
۲. sort only → index on sort field.
۳. `partialFilterExpression={"status": "active"}`.
۴. query fields ⊂ index fields → covered.
۵. aggregate with $indexStats.
۶. `.hint("status_1_city_1")`.
