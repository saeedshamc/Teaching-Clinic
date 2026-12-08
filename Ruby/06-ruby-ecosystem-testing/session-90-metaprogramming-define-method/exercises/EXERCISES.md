# تمرین‌های جلسه ۹۰ — define_method

## آسان
1. کلاسی بسازید که برای هر آیتم در `[:red, :green, :blue]` متد `is_red?` و... بسازد.
2. با `define_method` متدی بسازید که نامش از متغیر runtime می‌آید.

## متوسط
3. یک `method_added` hook بنویسید که هر متد جدید را در یک آرایه ثبت کند.
4. DSL ساده: `property :name` که getter و setter بسازد (مثل attr_accessor ولی با define_method).

## سخت
5. کلاسی بسازید که متدهایش را بر اساس config hash در runtime بسازد — هر key یک متد.
6. `define_method` با `super` — راهی پیدا کنید که متد داینامیک بتواند `super` را صدا بزند (راهنمایی: `Module#instance_method` و `UnboundMethod#bind`).
