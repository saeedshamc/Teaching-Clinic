# تمرین‌های جلسه ۳۲ — StateFlow و SharedFlow

## آسان

1. **StateFlow**: `MutableStateFlow(0)` بسازید و value را update کنید.
2. **SharedFlow**: `MutableSharedFlow<String>` بسازید و emit کنید.
3. **collect**: هر دو را collect کنید.

## متوسط

4. **stateIn**: Flow را به StateFlow تبدیل کنید.
5. **shareIn**: Flow را به SharedFlow تبدیل کنید.

## سخت

6. **encapsulation**: private MutableStateFlow + public StateFlow.
7. **replay**: SharedFlow با replay=1 تست کنید.
