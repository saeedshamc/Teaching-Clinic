# دورهٔ کامل Android با Kotlin و Jetpack Compose

دوره‌ای جامع و عملی برای توسعهٔ اپلیکیشن‌های اندروید مدرن — از نصب محیط تا انتشار در Google Play. شامل مبانی Kotlin، Jetpack Compose، معماری، Firebase، تست، عملکرد، امنیت و پروژه‌های نهایی. بخش‌های Legacy (XML Views، Fragment، Java-era) هم پوشش داده شده‌اند.

## فازها

| فاز | محتوا | جلسات |
|---|---|---|
| 1 | راه‌اندازی و مبانی Kotlin | 1–13 |
| 2 | شی‌گرایی و کالکشن‌های Kotlin | 14–27 |
| 3 | Coroutines و Flow | 28–35 |
| 4 | مبانی Android | 36–45 |
| 5 | مبانی Compose | 46–53 |
| 6 | Layoutها و لیست‌ها | 54–61 |
| 7 | تم و State/Side-Effects | 62–74 |
| 8 | Navigation، انیمیشن و فرم‌ها | 75–91 |
| 9 | معماری و Dependency Injection | 92–104 |
| 10 | شبکه و دادهٔ محلی | 105–118 |
| 11 | Background و Media/Device | 119–132 |
| 12 | Firebase و Adaptive | 133–144 |
| 13 | تست و Performance | 145–156 |
| 14 | امنیت و Gradle | 157–167 |
| 15 | Legacy، KMP و انتشار | 168–183 |
| 16 | پروژه‌های نهایی (Capstone) | 179–182 |

## فهرست کامل جلسات


### فاز 1 — راه‌اندازی و مبانی Kotlin (1–13)
- 01. `00-setup/session-01-android-setup-overview/` — نصب Android Studio و JDK
- 02. `00-setup/session-02-sdk-emulator-device/` — SDK، Emulator و دیباگ روی دستگاه
- 03. `00-setup/session-03-first-project-and-git/` — اولین پروژه و Git
- 04. `01-kotlin-fundamentals/session-04-kotlin-hello-world/` — اولین برنامه Kotlin
- 05. `01-kotlin-fundamentals/session-05-variables-and-types/` — متغیرها و انواع داده
- 06. `01-kotlin-fundamentals/session-06-null-safety/` — Null Safety
- 07. `01-kotlin-fundamentals/session-07-control-flow/` — کنترل جریان
- 08. `01-kotlin-fundamentals/session-08-functions/` — توابع
- 09. `01-kotlin-fundamentals/session-09-strings-and-templates/` — رشته‌ها و Template
- 10. `01-kotlin-fundamentals/session-10-collections-basics/` — کالکشن‌های پایه
- 11. `01-kotlin-fundamentals/session-11-exceptions-io/` — Exception و I/O
- 12. `01-kotlin-fundamentals/session-12-stdlib-and-tools/` — کتابخانه استاندارد و ابزارها
- 13. `01-kotlin-fundamentals/session-13-console-project/` — پروژه کنسولی

### فاز 2 — شی‌گرایی و کالکشن‌های Kotlin (14–27)
- 14. `02-kotlin-oop-and-idioms/session-14-classes-and-objects/` — کلاس و Object
- 15. `02-kotlin-oop-and-idioms/session-15-constructors-properties/` — Constructor و Property
- 16. `02-kotlin-oop-and-idioms/session-16-data-sealed-enum/` — Data، Sealed و Enum
- 17. `02-kotlin-oop-and-idioms/session-17-interfaces-delegation/` — Interface و Delegation
- 18. `02-kotlin-oop-and-idioms/session-18-generics/` — Generics
- 19. `02-kotlin-oop-and-idioms/session-19-extension-functions/` — Extension Functions
- 20. `02-kotlin-oop-and-idioms/session-20-scope-functions/` — Scope Functions
- 21. `02-kotlin-oop-and-idioms/session-21-operator-overloading/` — Operator Overloading
- 22. `02-kotlin-oop-and-idioms/session-22-oop-domain-project/` — پروژه دامنه بانکی
- 23. `03-kotlin-collections-functional/session-23-collections-advanced/` — کالکشن‌های پیشرفته
- 24. `03-kotlin-collections-functional/session-24-lambdas-hof/` — Lambda و Higher-Order
- 25. `03-kotlin-collections-functional/session-25-sequences/` — Sequence
- 26. `03-kotlin-collections-functional/session-26-functional-idioms/` — Idiomهای تابعی
- 27. `03-kotlin-collections-functional/session-27-data-processing-project/` — پروژه پردازش داده

### فاز 3 — Coroutines و Flow (28–35)
- 28. `04-kotlin-coroutines-flow/session-28-coroutines-basics/` — Coroutineهای پایه
- 29. `04-kotlin-coroutines-flow/session-29-dispatchers/` — Dispatchers
- 30. `04-kotlin-coroutines-flow/session-30-structured-concurrency/` — Structured Concurrency
- 31. `04-kotlin-coroutines-flow/session-31-flow-basics/` — Flow
- 32. `04-kotlin-coroutines-flow/session-32-stateflow-sharedflow/` — StateFlow و SharedFlow
- 33. `04-kotlin-coroutines-flow/session-33-channels-concurrency/` — Channel و Concurrency
- 34. `04-kotlin-coroutines-flow/session-34-coroutines-exceptions-testing/` — Exception و تست Coroutine
- 35. `04-kotlin-coroutines-flow/session-35-download-manager-project/` — پروژه Download Manager

### فاز 4 — مبانی Android (36–45)
- 36. `05-android-fundamentals/session-36-android-platform-overview/` — معرفی پلتفرم و Componentها
- 37. `05-android-fundamentals/session-37-first-compose-app/` — اولین اپ Compose
- 38. `05-android-fundamentals/session-38-activity-lifecycle/` — Activity و Lifecycle
- 39. `05-android-fundamentals/session-39-manifest-and-intents/` — Manifest و Intent
- 40. `05-android-fundamentals/session-40-resources/` — Resourceها
- 41. `05-android-fundamentals/session-41-context/` — Context
- 42. `05-android-fundamentals/session-42-runtime-permissions/` — Runtime Permission
- 43. `05-android-fundamentals/session-43-gradle-and-build/` — Gradle و Build
- 44. `05-android-fundamentals/session-44-process-and-task-model/` — Process و Task Model
- 45. `05-android-fundamentals/session-45-debugging-and-logcat/` — دیباگ و Logcat

### فاز 5 — مبانی Compose (46–53)
- 46. `06-compose-basics/session-46-composable-functions/` — Composable و Recomposition
- 47. `06-compose-basics/session-47-remember-and-state/` — State و remember
- 48. `06-compose-basics/session-48-basic-components/` — کامپوننت‌های پایه
- 49. `06-compose-basics/session-49-modifier/` — Modifier
- 50. `06-compose-basics/session-50-recomposition-deep/` — Recomposition عمیق و Stability
- 51. `06-compose-basics/session-51-previews/` — Preview
- 52. `06-compose-basics/session-52-state-hoisting-udf/` — State Hoisting و UDF
- 53. `06-compose-basics/session-53-notes-app-project/` — پروژه اپ Notes

### فاز 6 — Layoutها و لیست‌ها (54–61)
- 54. `07-compose-layouts-and-lists/session-54-row-column-box/` — Row، Column و Box
- 55. `07-compose-layouts-and-lists/session-55-constraintlayout-compose/` — ConstraintLayout در Compose
- 56. `07-compose-layouts-and-lists/session-56-lazy-lists/` — LazyColumn و LazyRow
- 57. `07-compose-layouts-and-lists/session-57-lazy-grid-and-pager/` — LazyGrid و Pager
- 58. `07-compose-layouts-and-lists/session-58-scaffold-appbar/` — Scaffold و AppBar
- 59. `07-compose-layouts-and-lists/session-59-custom-layouts/` — Custom Layout
- 60. `07-compose-layouts-and-lists/session-60-large-lists-performance/` — بهینه‌سازی لیست‌های بزرگ
- 61. `07-compose-layouts-and-lists/session-61-contacts-list-project/` — پروژه لیست مخاطبین

### فاز 7 — تم و State/Side-Effects (62–74)
- 62. `08-compose-theming-material3/session-62-material3-theme/` — Material 3 Theme
- 63. `08-compose-theming-material3/session-63-dynamic-color-dark/` — Dynamic Color و Dark Mode
- 64. `08-compose-theming-material3/session-64-rtl-persian-support/` — پشتیبانی RTL و فارسی
- 65. `08-compose-theming-material3/session-65-typography-fonts-icons/` — Typography، Font و Icon
- 66. `08-compose-theming-material3/session-66-clinic-theme-project/` — پروژه تم کلینیک
- 67. `08-compose-theming-material3/session-67-theming-best-practices/` — بهترین‌رویه‌های Theming
- 68. `09-compose-state-and-side-effects/session-68-remembersaveable-derivedstate/` — rememberSaveable و derivedStateOf
- 69. `09-compose-state-and-side-effects/session-69-snapshotflow/` — snapshotFlow
- 70. `09-compose-state-and-side-effects/session-70-launchedeffect/` — LaunchedEffect
- 71. `09-compose-state-and-side-effects/session-71-disposableeffect/` — DisposableEffect
- 72. `09-compose-state-and-side-effects/session-72-producestate-coroutine-scope/` — produceState و rememberCoroutineScope
- 73. `09-compose-state-and-side-effects/session-73-stability-performance/` — Stability و Performance
- 74. `09-compose-state-and-side-effects/session-74-timer-app-project/` — پروژه تایمر

### فاز 8 — Navigation، انیمیشن و فرم‌ها (75–91)
- 75. `10-compose-navigation/session-75-navhost-and-routes/` — NavHost و Route
- 76. `10-compose-navigation/session-76-type-safe-navigation/` — Type-Safe Navigation
- 77. `10-compose-navigation/session-77-nested-graphs-deeplinks/` — Nested Graph و Deep Link
- 78. `10-compose-navigation/session-78-bottom-bar-navigation/` — Bottom Bar
- 79. `10-compose-navigation/session-79-transitions-shared-elements/` — Transition و Shared Element
- 80. `10-compose-navigation/session-80-multi-screen-project/` — پروژه ناوبری چندصفحه‌ای
- 81. `11-compose-animation-graphics/session-81-animate-as-state/` — animate*AsState و Animatable
- 82. `11-compose-animation-graphics/session-82-animated-visibility-content/` — AnimatedVisibility و AnimatedContent
- 83. `11-compose-animation-graphics/session-83-gestures/` — Gestureها
- 84. `11-compose-animation-graphics/session-84-canvas-drawing/` — Canvas و Custom Drawing
- 85. `11-compose-animation-graphics/session-85-infinite-transitions/` — Infinite Transition
- 86. `11-compose-animation-graphics/session-86-drawing-app-project/` — پروژه نقاشی تعاملی
- 87. `12-compose-forms-input/session-87-text-input-fields/` — TextField و Input
- 88. `12-compose-forms-input/session-88-forms-and-validation/` — فرم و Validation
- 89. `12-compose-forms-input/session-89-focus-keyboard-ime/` — Focus، Keyboard و IME
- 90. `12-compose-forms-input/session-90-accessibility-compose/` — Accessibility در Compose
- 91. `12-compose-forms-input/session-91-patient-registration-project/` — پروژه فرم ثبت بیمار

### فاز 9 — معماری و Dependency Injection (92–104)
- 92. `13-architecture/session-92-mvvm-intro/` — MVVM و ViewModel
- 93. `13-architecture/session-93-udf-stateflow/` — UDF و StateFlow
- 94. `13-architecture/session-94-repository-pattern/` — Repository Pattern
- 95. `13-architecture/session-95-use-cases/` — Use Case
- 96. `13-architecture/session-96-clean-architecture-android/` — Clean Architecture روی Android
- 97. `13-architecture/session-97-error-handling/` — Error Handling
- 98. `13-architecture/session-98-modularization/` — Modularization
- 99. `13-architecture/session-99-full-architecture-project/` — پروژه معماری کامل
- 100. `14-dependency-injection/session-100-manual-di/` — Manual DI
- 101. `14-dependency-injection/session-101-hilt-setup/` — Hilt Setup
- 102. `14-dependency-injection/session-102-hilt-advanced/` — Hilt پیشرفته
- 103. `14-dependency-injection/session-103-koin-and-comparison/` — Koin و مقایسه
- 104. `15-networking/session-104-retrofit-basics/` — Retrofit

### فاز 10 — شبکه و دادهٔ محلی (105–118)
- 105. `15-networking/session-105-okhttp-interceptors/` — OkHttp و Interceptor
- 106. `15-networking/session-106-ktor-client/` — Ktor Client
- 107. `15-networking/session-107-kotlinx-serialization/` — kotlinx.serialization
- 108. `15-networking/session-108-network-error-caching/` — Error Handling و Caching شبکه
- 109. `15-networking/session-109-offline-first-network/` — Offline-First
- 110. `15-networking/session-110-api-project/` — پروژه API
- 111. `16-local-data/session-111-room-basics/` — Room مبانی
- 112. `16-local-data/session-112-room-relations-flow/` — Relations و Flow در Room
- 113. `16-local-data/session-113-room-migrations/` — Migration در Room
- 114. `16-local-data/session-114-datastore/` — DataStore
- 115. `16-local-data/session-115-files-secure-storage/` — فایل و Secure Storage
- 116. `16-local-data/session-116-paging3/` — Paging 3
- 117. `16-local-data/session-117-offline-notes-project/` — پروژه یادداشت آفلاین
- 118. `17-background-work/session-118-workmanager-basics/` — WorkManager

### فاز 11 — Background و Media/Device (119–132)
- 119. `17-background-work/session-119-foreground-services/` — Foreground Service
- 120. `17-background-work/session-120-alarms-broadcasts/` — Alarm و BroadcastReceiver
- 121. `17-background-work/session-121-notifications/` — Notification
- 122. `17-background-work/session-122-services-job-scheduler/` — Serviceها و JobScheduler
- 123. `17-background-work/session-123-sync-worker-project/` — پروژه Sync Worker
- 124. `18-media-and-device-features/session-124-coil-images/` — Coil و Image Loading
- 125. `18-media-and-device-features/session-125-camerax/` — CameraX
- 126. `18-media-and-device-features/session-126-media3-exoplayer/` — Media3 و ExoPlayer
- 127. `18-media-and-device-features/session-127-location-maps/` — Location و Maps
- 128. `18-media-and-device-features/session-128-sensors/` — Sensors
- 129. `18-media-and-device-features/session-129-ble-basics/` — Bluetooth LE
- 130. `18-media-and-device-features/session-130-biometric-glance-widgets/` — Biometric و Glance Widget
- 131. `18-media-and-device-features/session-131-photo-gallery-project/` — پروژه گالری عکس
- 132. `19-firebase-and-backend-services/session-132-firebase-setup-auth/` — Firebase Setup و Auth

### فاز 12 — Firebase و Adaptive (133–144)
- 133. `19-firebase-and-backend-services/session-133-firestore/` — Firestore
- 134. `19-firebase-and-backend-services/session-134-storage-fcm/` — Storage و FCM
- 135. `19-firebase-and-backend-services/session-135-remote-config-crashlytics/` — Remote Config و Crashlytics
- 136. `19-firebase-and-backend-services/session-136-analytics-updates-reviews/` — Analytics، In-App Update و Review
- 137. `19-firebase-and-backend-services/session-137-firebase-chat-project/` — پروژه چت Firebase
- 138. `20-adaptive-and-multi-form-factor/session-138-window-size-classes/` — Window Size Classes
- 139. `20-adaptive-and-multi-form-factor/session-139-tablets-foldables/` — تبلت و Foldable
- 140. `20-adaptive-and-multi-form-factor/session-140-wear-tv-auto/` — Wear OS، TV و Auto
- 141. `20-adaptive-and-multi-form-factor/session-141-adaptive-project/` — پروژه Adaptive
- 142. `21-testing-and-quality/session-142-junit-mockk-turbine/` — JUnit، MockK و Turbine
- 143. `21-testing-and-quality/session-143-compose-ui-tests/` — Compose UI Test
- 144. `21-testing-and-quality/session-144-espresso-legacy/` — Espresso (Legacy)

### فاز 13 — تست و Performance (145–156)
- 145. `21-testing-and-quality/session-145-screenshot-tests/` — Screenshot، Lint و detekt
- 146. `21-testing-and-quality/session-146-lint-detekt-ktlint/` — TDD روی Android
- 147. `21-testing-and-quality/session-147-testing-project/` — پروژه تست
- 148. `22-performance-and-optimization/session-148-android-profiler/` — Android Profiler
- 149. `22-performance-and-optimization/session-149-macrobenchmark-baseline/` — Macrobenchmark و Baseline Profile
- 150. `22-performance-and-optimization/session-150-r8-proguard/` — R8 و ProGuard
- 151. `22-performance-and-optimization/session-151-compose-performance/` — Performance در Compose
- 152. `22-performance-and-optimization/session-152-performance-project/` — پروژه بهینه‌سازی
- 153. `23-security/session-153-keystore-encrypted-storage/` — Keystore و Encrypted Storage
- 154. `23-security/session-154-network-security-config/` — Network Security Config
- 155. `23-security/session-155-secure-coding-owasp/` — Secure Coding و OWASP
- 156. `23-security/session-156-obfuscation-secrets/` — Obfuscation و مدیریت Secrets

### فاز 14 — امنیت و Gradle (157–167)
- 157. `23-security/session-157-security-project/` — پروژه امنیت
- 158. `24-gradle-and-build-systems/session-158-gradle-kotlin-dsl/` — Gradle Kotlin DSL
- 159. `24-gradle-and-build-systems/session-159-version-catalogs/` — Version Catalog
- 160. `24-gradle-and-build-systems/session-160-ksp-and-kapt-legacy/` — KSP و kapt قدیمی
- 161. `24-gradle-and-build-systems/session-161-build-variants-flavors/` — Build Variants و Flavors
- 162. `24-gradle-and-build-systems/session-162-multi-module-convention-plugins/` — Multi-Module و Convention Plugin
- 163. `24-gradle-and-build-systems/session-163-gradle-capstone/` — پروژه Gradle
- 164. `25-legacy-android/session-164-xml-views-viewbinding/` — XML Views و ViewBinding
- 165. `25-legacy-android/session-165-fragments-recyclerview-legacy/` — Fragment و RecyclerView (Legacy)
- 166. `25-legacy-android/session-166-asynctask-deprecated/` — AsyncTask و APIهای منسوخ
- 167. `25-legacy-android/session-167-java-interop/` — Java Interop

### فاز 15 — Legacy، KMP و انتشار (168–183)
- 168. `25-legacy-android/session-168-compose-interop/` — Compose Interop
- 169. `25-legacy-android/session-169-legacy-to-compose-migration/` — مهاجرت Legacy به Compose
- 170. `26-kotlin-multiplatform-intro/session-170-kmp-overview/` — Kotlin Multiplatform Overview
- 171. `26-kotlin-multiplatform-intro/session-171-compose-multiplatform/` — Compose Multiplatform
- 172. `26-kotlin-multiplatform-intro/session-172-kmp-project/` — پروژه KMP
- 173. `27-publishing-and-cicd/session-173-signing-and-keystore/` — Signing و Keystore
- 174. `27-publishing-and-cicd/session-174-app-bundle-play-console/` — AAB و Play Console
- 175. `27-publishing-and-cicd/session-175-release-tracks-versioning/` — Release Tracks و Versioning
- 176. `27-publishing-and-cicd/session-176-github-actions-android/` — GitHub Actions برای Android
- 177. `27-publishing-and-cicd/session-177-firebase-app-distribution/` — Firebase App Distribution
- 178. `27-publishing-and-cicd/session-178-publish-project/` — پروژه انتشار

### فاز 16 — پروژه‌های نهایی (Capstone) (179–182)
- 179. `99-capstone-projects/session-179-capstone-offline-first/` — اپ آفلاین‌محور کلینیک
- 180. `99-capstone-projects/session-180-capstone-realtime-firebase/` — اپ چت Real-time با Firebase
- 181. `99-capstone-projects/session-181-capstone-clean-arch-multimodule/` — اپ Multi-Module Clean Architecture
- 182. `99-capstone-projects/session-182-capstone-final/` — پروژه نهایی ترکیبی
