# تمرین‌های جلسهٔ ۱۶۵

## آسان
۱. روی هر ردیف RecyclerView کلیک‌پذیر کنید و position را با Toast نشان دهید.
۲. `GridLayoutManager` با ۲ ستون امتحان کنید.

## متوسط
۳. `ListAdapter` + `DiffUtil.ItemCallback` پیاده کنید تا به‌جای `notifyDataSetChanged` از `submitList` استفاده شود.
۴. یک Fragment دوم (`DetailFragment`) بسازید که با کلیک روی ردیف باز شود و از `parentFragmentManager` برای navigation استفاده کند.

## سخت
۵. `setHasOptionsMenu(true)` و `onCreateOptionsMenu` را در Fragment تست کنید (الگوی قدیمی menu).
۶. یک `ItemTouchHelper` برای swipe-to-delete روی RecyclerView اضافه کنید.
