# جلسهٔ ۱۶۵ — Fragment و RecyclerView (Legacy)

## اهداف یادگیری
- lifecycle Fragment و difference با Activity
- RecyclerView: Adapter، ViewHolder، LayoutManager
- الگوی Fragment + ViewBinding در کدهای قدیمی
- چرا Jetpack Compose این دو را جایگزین کرد

## پیش‌نیازها
- جلسهٔ ۱۶۴ (XML Views و ViewBinding)

## مدت پیشنهادی: ۹۰ دقیقه

> ⚠️ **Legacy session** — برای UI جدید Compose استفاده کنید. این جلسه برای خواندن/migrate کدهای قدیمی است.

## مبحث ۱ — Fragment چیست؟

Fragment یک «بخش reusable از UI» با lifecycle مستقل است که داخل Activity زندگی می‌کند:

```kotlin
class PatientListFragment : Fragment() {
    override fun onCreateView(inflater, container, savedInstanceState): View {
        _binding = FragmentListBinding.inflate(inflater, container, false)
        return binding.root
    }
    override fun onViewCreated(view, savedInstanceState) { /* مقداردهی viewها */ }
    override fun onDestroyView() { _binding = null }   // ← جلوگیری از leak
}
```

**الگوی `_binding`/`binding`:**
```kotlin
private var _binding: FragmentListBinding? = null
private val binding get() = _binding!!
```
چون view بعد از `onDestroyView` destroy می‌شود، reference را null می‌کنیم.

## مبحث ۲ — گذاشتن Fragment در Activity

```kotlin
supportFragmentManager.beginTransaction()
    .replace(R.id.fragmentContainer, PatientListFragment())
    .commit()
```

یا در XML:
```xml
<androidx.fragment.app.FragmentContainerView
    android:id="@+id/fragmentContainer" ... />
```

## مبحث ۳ — RecyclerView

سه collaborator:

```kotlin
binding.recyclerView.layoutManager = LinearLayoutManager(requireContext())
binding.recyclerView.adapter = PatientAdapter(patients)
```

**Adapter** — پل بین data و viewها:

```kotlin
class PatientAdapter(private val items: List<String>) :
    RecyclerView.Adapter<PatientAdapter.VH>() {

    class VH(val binding: ItemRowBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemRowBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return VH(binding)
    }
    override fun onBindViewHolder(holder: VH, position: Int) {
        holder.binding.itemText.text = items[position]
    }
    override fun getItemCount() = items.size
}
```

- `onCreateViewHolder` فقط وقتی view جدید لازم است صدا زده می‌شود (recycling)
- `onBindViewHolder` برای هر آیتمِ قابل‌مشاهده صدا زده می‌شود
- برای لیست‌های بزرگ `ListAdapter` + `DiffUtil` بهتر است

## مبحث ۴ — چرا Compose جایگزین شد؟

| RecyclerView | LazyColumn |
|---|---|
| Adapter + ViewHolder + LayoutManager | یک composable |
| notifyDataSetChanged → flicker | state-driven recomposition |
| boilerplate زیاد | ~۱۰ خط |

## اشتباهات رایج
- فراموش کردن `_binding = null` در `onDestroyView` → memory leak
- استفاده از `Fragment()` بدون lifecycle owner درست
- `findViewById` روی viewهای RecyclerView بعد از recycle

## جمع‌بندی

`project/solution` یک لیست بیماران با Fragment + RecyclerView + ViewBinding است — `assembleDebug` موفق.

**جلسهٔ بعدی:** session-166 — AsyncTask و APIهای منسوخ
