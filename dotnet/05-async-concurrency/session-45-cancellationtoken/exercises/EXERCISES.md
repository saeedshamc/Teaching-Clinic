# تمرین‌های جلسه ۴۵ — CancellationToken

## آسان
1. `CancellationTokenSource` با `CancelAfter(5000)` برای timeout.
2. `ThrowIfCancellationRequested` در حلقه.
3. `await Task.Delay(100, ct)` برای cancellable delay.

## متوسط
4. `CreateLinkedTokenSource` برای ترکیب دو token.
5. `Register` برای callback هنگام cancel.

## سخت
6. cancellable download با `HttpClient.GetAsync(url, ct)` — و cancel button در UI.
