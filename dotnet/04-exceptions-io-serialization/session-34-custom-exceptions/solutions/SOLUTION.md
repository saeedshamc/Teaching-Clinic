# پاسخ تمرین‌های جلسه ۳۴

## آسان
1. `class NotFoundException<T>:Exception{public NotFoundException(string name):base($"{typeof(T).Name} '{name}' not found"){}}`
2. `class ValidationException:Exception{public List<string> Errors{get;}=new();}`
3. `enum PaymentError{InsufficientFunds,CardDeclined,Timeout} class PaymentException:Exception{public PaymentError Code{get;}}`

## متوسط
4. `AppException→BusinessException→OrderException→InvalidOrderException` — هر کدام specific‌تر.
5. `catch(SqlException ex){throw new DataAccessException("DB error",ex);}`

## سخت
Exception برای: null ref، invalid cast، programmer error — چیزهایی که «نباید» اتفاق بیفتند.
Result برای: file not found، validation failed، user not found — چیزهایی که «ممکن است» اتفاق بیفتند و caller باید مدیریت کند.
