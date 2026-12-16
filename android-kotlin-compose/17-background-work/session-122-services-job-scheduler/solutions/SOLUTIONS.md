# راه‌حل تمرین‌های جلسه ۱۲۲

## آسان

```kotlin
class CalculatorService : Service() {
    private val binder = CalculatorBinder()

    inner class CalculatorBinder : Binder() {
        fun getService(): CalculatorService = this@CalculatorService
    }

    fun add(a: Int, b: Int): Int = a + b

    override fun onBind(intent: Intent?): IBinder = binder
}
```

## متوسط

```kotlin
private val connection = object : ServiceConnection {
    override fun onServiceConnected(name: ComponentName?, service: IBinder?) {
        val binder = service as CalculatorService.CalculatorBinder
        calculatorService = binder.getService()
    }
    override fun onServiceDisconnected(name: ComponentName?) { }
}

bindService(intent, connection, Context.BIND_AUTO_CREATE)
```

## سخت

JobScheduler deprecated است — از WorkManager استفاده کنید.
