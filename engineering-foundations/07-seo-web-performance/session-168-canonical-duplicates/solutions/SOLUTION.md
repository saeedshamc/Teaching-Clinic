# راه‌حل‌ها — جلسهٔ ۱۶۸

۱. extract all rel=alternate → categorize by type.
۲. lowercase path comparison → detect case duplicates.
۳. follow canonical → canonical → detect chains >2 or loops.
۴. parse hreflang pairs → check if A→B has B→A reciprocal.
۵. split text into shingles → compute Jaccard similarity → flag >0.8.
۶. map old→new canonicals → generate redirect rules.
