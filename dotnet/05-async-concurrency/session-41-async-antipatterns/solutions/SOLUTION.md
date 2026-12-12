# پاسخ تمرین‌های جلسه ۴۱

## آسان
1. `var result = await GetDataAsync();` به‌جای `.Result`
2. `async Task ProcessAsync()` به‌جای `async void`
3. `await Task.Delay(1000)` به‌جای `Thread.Sleep(1000)`

## متوسط
4. `var result = await GetDataAsync();` به‌جای `Task.Run(() => GetDataAsync())`
5. `var result = await GetDataAsync();` — await را جابه‌جا نکنید

## سخت
در ASP.NET Core `.Result` معمولاً کار می‌کند (no SynchronizationContext) ولی در UI (WPF/WinForms) deadlock می‌دهد چون async منتظر UI thread است.
