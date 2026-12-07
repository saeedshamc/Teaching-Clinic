# پروژهٔ جلسه ۷۵ — System Monitor CLI

یک System Monitor CLI tool بسازید که:
- چندین log source را بخواند (syslog، JSON، CSV)
- Entryها را با regex و pattern matching parse کند
- Real-time statistics جمع‌آوری کند (counts per level، top errors، rates)
- گزارش به فرمت‌های مختلف export کند (JSON، CSV، HTML)
- Benchmark و performance report دهد
- Error handling کامل با custom exceptions

## تحویل
- `project/solution/main.rb` با کد کامل
- خروجی با `PROJECT-COMPLETE` پایان یابد
