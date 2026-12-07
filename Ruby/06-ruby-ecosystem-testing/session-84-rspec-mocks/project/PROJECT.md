# پروژهٔ جلسه ۸۴ — Email Service با RSpec Mocks

یک `EmailService` class بسازید که:
- `send_email(to, subject, body)` داشته باشد
- `send_bulk(emails)` برای multiple recipients
- Template rendering با variables
- Rate limiting (max N emails per minute)
- Mock tests برای SMTP client، template engine، rate limiter
- `instance_double` برای verified interfaces
- حداقل ۱۲ test case

## تحویل
- `project/solution/` با email_service.rb و email_service_spec.rb
