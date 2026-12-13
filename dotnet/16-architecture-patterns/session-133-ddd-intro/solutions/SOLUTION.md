# پاسخ تمرین‌های جلسه ۱۳۳

1. Domain-Driven Design — business domain at center
2. Entity = has identity؛ Value Object = equality by value, immutable
3. Shared vocabulary between developers and domain experts
4. `private set` properties + public methods for behavior
5. `record Money(decimal Amount, string Currency)` with validation
6. `Patient` as root + `Appointment` as child — external access via root only
