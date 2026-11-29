# پروژهٔ جلسه ۷۹ — Animated Onboarding

## صورت پروژه
یک onboarding flow با Lottie animations بسازید:
- `OnboardingPage` — ۳ pages با Lottie animations
- `PageIndicator` — dots با animated transition
- `SkipButton` — skip به login
- `NextButton` — go to next page
- `LottieController` — play animation on page change
- `DoneButton` — last page → login

نمونه:
```
[Animation] [Title] [Description]
  ○ ● ○
  [Skip] [Next]
```

برای هر page یک Lottie animation متفاوت استفاده کنید (مثلاً welcome.json, features.json, done.json).

## پاسخ
`solution/main.dart` — کپی در `lib/main.dart`
