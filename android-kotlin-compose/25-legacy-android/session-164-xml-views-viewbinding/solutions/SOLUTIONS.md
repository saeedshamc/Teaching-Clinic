# راه‌حل تمرین‌های جلسهٔ ۱۶۴

## آسان
```xml
<ImageView android:id="@+id/avatar" ... />
<ProgressBar android:id="@+id/progress" ... />
```
```kotlin
binding.avatar.setImageResource(R.drawable.ic_launcher)
binding.progress.visibility = View.VISIBLE
```

## متوسط
```kotlin
override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    outState.putString("name", binding.nameInput.text.toString())
}
override fun onRestoreInstanceState(savedInstanceState: Bundle) {
    super.onRestoreInstanceState(savedInstanceState)
    binding.nameInput.setText(savedInstanceState.getString("name"))
}
```

## سخت
- reusable layout `res/layout/view_label_input.xml` با `<include layout="@layout/view_label_input" .../>` — ViewBinding یک binding جدا برای هر include می‌سازد.
- در Fragment:
```kotlin
private var _binding: FragmentMainBinding? = null
private val binding get() = _binding!!
override fun onCreateView(...): View {
    _binding = FragmentMainBinding.inflate(inflater, container, false)
    return binding.root
}
override fun onDestroyView() { super.onDestroyView(); _binding = null }
```
