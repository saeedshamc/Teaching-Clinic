# راه‌حل تمرین‌های جلسهٔ ۱۶۸

## آسان
```kotlin
@Composable
fun LegacyEditText(value: String, onChange: (String) -> Unit) {
    var text by remember { mutableStateOf(value) }
    AndroidView(
        factory = { ctx -> EditText(ctx).apply {
            addTextChangedListener(object : TextWatcher {
                override fun afterTextChanged(s: Editable?) { onChange(s.toString()) }
                override fun beforeTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
                override fun onTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
            })
        }},
        update = { view -> if (view.text.toString() != value) view.setText(value) }
    )
}
```

## متوسط
```kotlin
AndroidViewBinding(
    factory = { inflater, parent, attach ->
        FragmentBannerBinding.inflate(inflater, parent, attach)
    },
    update = { binding -> binding.title.text = state.title }
)
```
`onRelease = { view -> view.imageView.setImageDrawable(null) }` برای آزادسازی bitmap.

## سخت
- MapView/WebView نیازمند lifecycle forwarding است: در composable با `DisposableEffect` یا `AndroidView` با `onRelease` و در Activity قدیمی `mapView.onResume()/onPause()` صدا بزنید.
- state مشترک: یک `ViewModel` که هم Compose (`collectAsState`) و هم RecyclerView قدیمی (callback) از آن بخوانند.
