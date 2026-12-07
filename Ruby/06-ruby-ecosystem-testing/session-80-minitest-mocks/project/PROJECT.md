# پروژهٔ جلسه ۸۰ — Payment Gateway با Mock Tests

یک `PaymentGateway` class بسازید که:
- `charge(amount)` و `refund(transaction_id)` داشته باشد
- `Transaction` object برگرداند
- Retry logic برای failed charges
- Mock tests برای همهٔ سناریوها: success، failure، retry، refund
- `stub` برای time-based logic

## تحویل
- `project/solution/` با payment_gateway.rb و test_payment_gateway.rb
