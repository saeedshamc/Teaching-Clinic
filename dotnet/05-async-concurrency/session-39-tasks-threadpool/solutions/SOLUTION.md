# پاسخ تمرین‌های جلسه ۳۹

## آسان
1. `var t=Task.Run(()=>{Thread.Sleep(100);return 42;});`
2. `await Task.WhenAll(t1,t2,t3)`
3. `await Task.Delay(1000)`

## متوسط
4. `var winner=await Task.WhenAny(fast,slow); var result=await winner;`
5. `try{await task}catch(Exception ex){...}`

## سخت
`TaskCreationOptions.LongRunning` dedicated thread می‌دهد برای کارهای طولانی بدون block کردن thread pool.
