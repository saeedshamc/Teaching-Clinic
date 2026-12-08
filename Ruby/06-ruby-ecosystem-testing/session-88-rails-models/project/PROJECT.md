# پروژهٔ جلسه ۸۸ — E-commerce Models با ActiveRecord

یک E-commerce domain با Rails بسازید:
- `User`, `Product`, `Order`, `OrderItem`, `Review`
- Associations کامل (User has_many Orders، Order has_many OrderItems، Product has_many Reviews)
- Validations برای همهٔ مدل‌ها
- Scopes: `active_products`، `pending_orders`، `recent_reviews`
- Callbacks: `before_save` برای slug، `after_create` برای order number
- total price برای Order
- Test با `rails runner`

## تحویل
- `project/solution/` با اسکریپت ساخت models و تست
