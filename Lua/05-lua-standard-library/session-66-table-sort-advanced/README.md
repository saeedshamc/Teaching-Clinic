# جلسه ۶۶ — `table.sort` پیشرفته

## اهداف یادگیری
- `table.sort` با custom comparator
- multi-key sorting
- stable vs unstable sort
- sorting objects با metatables
- `table.sort` internals

## پیش‌نیازها
- جلسه‌های ۱ تا ۶۵

## `table.sort`

```lua
table.sort(t)                    -- ascending
 table.sort(t, function(a,b) return a < b end)  -- custom
table.sort(t, function(a,b) return a.score > b.score end)  -- descending
```

## نکات

- **Unstable:** ترتیب equal elements تضمین نمی‌شود
- برای stable sort باید index را هم مقایسه کنید
- comparator باید strict weak ordering باشد

## کد این جلسه

`code/main.lua` sortهای مختلف را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
