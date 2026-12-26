# راه‌حل‌ها — جلسهٔ ۱۷۴

۱. VideoObject: name, description, thumbnailUrl, uploadDate, duration. Event: name, startDate, location, organizer.
۲. add fields + validation for price validity window.
۳. parse microdata attributes → map to schema.org → output JSON-LD.
۴. fetch reviews → normalize → compute AggregateRating.
۵. run both schemas through validator → compare rich result eligibility + warnings.
۶. parse Merchant Center feed → map fields → generate Product schema per item.
