# راه‌حل تمرین‌های جلسهٔ ۱۶۵

## آسان
```kotlin
// در VH.init یا onBindViewHolder:
holder.itemView.setOnClickListener {
    Toast.makeText(it.context, "Clicked ${items[position]}", Toast.LENGTH_SHORT).show()
}
```
`binding.recyclerView.layoutManager = GridLayoutManager(requireContext(), 2)`

## متوسط
```kotlin
class PatientAdapter : ListAdapter<String, VH>(DIFF) {
    companion object {
        val DIFF = object : DiffUtil.ItemCallback<String>() {
            override fun areItemsTheSame(a: String, b: String) = a == b
            override fun areContentsTheSame(a: String, b: String) = a == b
        }
    }
}
// استفاده: adapter.submitList(newList) — بدون notifyDataSetChanged
```

## سخت
- Menu قدیمی: `override fun onCreateOptionsMenu(menu: Menu, inflater: MenuInflater)` + `activity?.addMenuProvider` در نسخه‌های جدیدتر.
- `ItemTouchHelper(SimpleCallback)` با `onSwiped` که آیتم را از لیست حذف و `notifyItemRemoved` صدا می‌زند.
