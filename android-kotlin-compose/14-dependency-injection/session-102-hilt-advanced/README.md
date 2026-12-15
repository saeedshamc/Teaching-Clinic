# جلسه ۱۰۲ — Hilt پیشرفته

## اهداف یادگیری

- `@Qualifier` برای چند implementation از یک interface.
- Scopeها: `@Singleton`، `@ActivityRetainedScoped`، `@ViewModelScoped`.
- `@Binds` در برابر `@Provides`.
- Multibindings: `@IntoSet` و `@IntoMap` با `@StringKey`.
- Componentها و `SingletonComponent`.

## پیش‌نیازها

- جلسهٔ ۱۰۱ کامل شده باشد.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Qualifier

وقتی دو implementation از یک interface دارید، Hilt نمی‌تواند تشخیص دهد کدام را inject کند:

```kotlin
interface PatientDataSource {
    fun fetch(): String
}

class LocalPatientSource @Inject constructor() : PatientDataSource {
    override fun fetch() = "Local cache"
}

class RemotePatientSource @Inject constructor() : PatientDataSource {
    override fun fetch() = "Remote API"
}
```

### تعریف Qualifier

```kotlin
@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class LocalDataSource

@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class RemoteDataSource
```

### Module با @Binds

```kotlin
@Module
@InstallIn(SingletonComponent::class)
abstract class DataSourceModule {
    @Binds
    @LocalDataSource
    abstract fun bindLocalSource(impl: LocalPatientSource): PatientDataSource

    @Binds
    @RemoteDataSource
    abstract fun bindRemoteSource(impl: RemotePatientSource): PatientDataSource
}
```

### استفاده در ViewModel

```kotlin
@HiltViewModel
class AdvancedViewModel @Inject constructor(
    @LocalDataSource private val localSource: PatientDataSource,
    @RemoteDataSource private val remoteSource: PatientDataSource
) : ViewModel() { }
```

---

## بخش ۲ — Scopeها

| Scope | Lifecycle | کاربرد |
|---|---|---|
| `@Singleton` | کل اپ | App-wide dependencies |
| `@ActivityRetainedScoped` | Activity + configuration change | Activity-scoped با survive rotation |
| `@ViewModelScoped` | ViewModel | Dependencies مخصوص یک ViewModel |
| `@FragmentScoped` | Fragment | Dependencies مخصوص یک Fragment |

```kotlin
@Singleton
class AppConfig @Inject constructor() {
    val appName = "Clinic App"
}
```

---

## بخش ۳ — @Binds در برابر @Provides

| | `@Binds` | `@Provides` |
|---|---|---|
| نوع | abstract method | concrete method |
| Module | `abstract class` | `object` یا `class` |
| بدنه | ندارد | دارد |
| کاربرد | interface → implementation | ساخت object یا complex logic |

```kotlin
// @Binds — بدون بدنه
@Module
@InstallIn(SingletonComponent::class)
abstract class RepoModule {
    @Binds
    abstract fun bindRepository(impl: PatientRepositoryImpl): PatientRepository
}

// @Provides — با بدنه
@Module
@InstallIn(SingleionComponent::class)
object NetworkModule {
    @Provides
    fun provideOkHttpClient(): OkHttpClient {
        return OkHttpClient.Builder().build()
    }
}
```

---

## بخش ۴ — Multibindings

### @IntoSet

```kotlin
@Module
@InstallIn(SingletonComponent::class)
object AnalyticsModule {
    @Provides
    @IntoSet
    fun provideLoginEvent(): AnalyticsEvent = LoginEvent()

    @Provides
    @IntoSet
    fun provideLogoutEvent(): AnalyticsEvent = LogoutEvent()
}

@HiltViewModel
class AnalyticsViewModel @Inject constructor(
    events: Set<@JvmSuppressWildcards AnalyticsEvent>
) : ViewModel() { }
```

### @IntoMap با @StringKey

```kotlin
@Module
@InstallIn(SingletonComponent::class)
object HandlerModule {
    @Provides
    @IntoMap
    @StringKey("login")
    fun provideLoginHandler(): AnalyticsEvent = LoginEvent()

    @Provides
    @IntoMap
    @StringKey("logout")
    fun provideLogoutHandler(): AnalyticsEvent = LogoutEvent()
}

@HiltViewModel
class HandlerViewModel @Inject constructor(
    @JvmSuppressWildcards handlers: Map<String, AnalyticsEvent>
) : ViewModel() { }
```

---

## بخش ۵ — Componentها

| Component | کاربرد |
|---|---|
| `SingletonComponent` | کل اپ — most common |
| `ActivityComponent` | Activity lifecycle |
| `FragmentComponent` | Fragment lifecycle |
| `ViewComponent` | View lifecycle |
| `ServiceComponent` | Service lifecycle |

```kotlin
@Module
@InstallIn(ActivityComponent::class)
object ActivityModule {
    @Provides
    fun provideActivityContext(@ActivityContext context: Context): Context = context
}
```

---

## بخش ۶ — Common Mistakes

| اشتباه | درست |
|---|---|
| دو implementation بدون qualifier | `@Qualifier` تعریف کنید |
| `@Provides` برای interface binding | `@Binds` در abstract class |
| forget `@IntoSet` | `@Provides` + `@IntoSet` برای Set |
| forget `@JvmSuppressWildcards` | برای generic collections لازم است |
| `@Singleton` برای همه چیز | فقط برای واقعاً singleton objects |

---

## جمع‌بندی

در این جلسه qualifierها، scopeها، `@Binds`/`@Provides` و multibindings را یاد گرفتید.

**جلسهٔ بعد:** `14-dependency-injection/session-103-koin-and-comparison/` — Koin و مقایسه
