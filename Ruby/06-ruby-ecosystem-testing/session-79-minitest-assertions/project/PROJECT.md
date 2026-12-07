# پروژهٔ جلسه ۷۹ — Validation Library با Tests

یک validation library بسازید و برایش test suite کامل بنویسید:
- `Validator` class با rules: presence، length، format، inclusion
- Custom error messages
- Chainable API: `validates :name, presence: true, length: { min: 2 }`
- Test coverage برای همهٔ rules و edge caseها
- استفاده از تمام assertionهای Minitest

## تحویل
- `project/solution/` با validator.rb و test_validator.rb
