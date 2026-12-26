# راه‌حل‌ها — جلسهٔ ۱۷۵

۱. Event: name, startDate, location, organizer, offers. VideoObject: name, thumbnailUrl, uploadDate, duration.
۲. assign @id به entities → cross-reference با @id در other schemas.
۳. extract all JSON-LD → merge into @graph → deduplicate → output single block.
۴. count entity signals → score completeness → suggest missing fields.
۵. generate @graph with N LocalBusiness nodes + Organization parent → validate connections.
