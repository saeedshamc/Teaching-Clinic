# راه‌حل تمرین‌های جلسه ۱۰۲

## آسان

```kotlin
@Qualifier
@Retention(AnnotationRetention.BINARY)
annotation class LocalDataSource

class LocalPatientSource @Inject constructor() : PatientDataSource
```

```kotlin
@Singleton
class AppConfig @Inject constructor()
```

## متوسط

```kotlin
@Module
@InstallIn(SingletonComponent::class)
abstract class DataSourceModule {
    @Binds
    @LocalDataSource
    abstract fun bindLocalSource(impl: LocalPatientSource): PatientDataSource
}
```

## سخت

```kotlin
@Provides
@IntoSet
fun provideLoginEvent(): AnalyticsEvent = LoginEvent()
```
