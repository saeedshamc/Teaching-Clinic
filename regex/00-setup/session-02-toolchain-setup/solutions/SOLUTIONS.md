# پاسخ تمرین‌های جلسهٔ ۲

تمرین‌های ۴ و ۸ کد دارند و با تست بررسی می‌شوند (`solutions.test.js` / `test_solutions.py`). بقیه پاسخ دستوری/توضیحی‌اند.

---

## ۱. نسخهٔ Node

```bash
node -v
node --version
```

هر دو یکی‌اند؛ `-v` کوتاه‌شدهٔ `--version` است. خروجی نمونه: `v24.20.0`.

## ۲. نسخهٔ Python روی سه سیستم

| سیستم | دستور | خروجی نمونه |
|---|---|---|
| Windows | `py -3 --version` | `Python 3.14.2` |
| Linux | `python3 --version` | `Python 3.14.2` |
| macOS | `python3 --version` | `Python 3.14.2` |

در ویندوز، `py` یک **launcher** است که می‌تواند چند نسخهٔ Python را مدیریت کند (`py -3.11`، `py -3.14`). `python3` معمولاً روی لینوکس/مک نام باینری واقعی است. روی ویندوز، `python` ممکن است به Microsoft Store اشاره کند (پنجرهٔ نصب باز می‌شود) — برای همین `py -3` امن‌تر است.

## ۳. اولین الگو: تاریخ ISO

```regex
\d\d\d\d-\d\d-\d\d
```

- `\d` رقم ۰–۹، چهار تا برای سال، دو تا برای ماه و دو تا برای روز.
- `-` خط تیرهٔ ثابت.

چرا بهتر از `\d+-\d+-\d+`؟ چون `\d+` «یک یا چند رقم» است و چیزهای غیرتاریخی مثل `123-4-56` را هم می‌گیرد. الگوی دقیق، دامنهٔ خطا را کم می‌کند.

```js
/\d\d\d\d-\d\d-\d\d/.test('123-4-56');  // false
/\d+-\d+-\d+/.test('123-4-56');         // true  ← زیادی سخاوتمندانه
```

## ۴. مقایسهٔ نسخه (پاسخ کدمحور)

```js
function parseVersion(text) {
  return (String(text).match(/\d+/g) || []).slice(0, 3).map(Number);
}

function versionAtLeast(current, minimum) {
  const a = parseVersion(current);
  const b = parseVersion(minimum);
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    const x = a[i] || 0;
    const y = b[i] || 0;
    if (x !== y) return x > y;
  }
  return true;
}
```

| ورودی | نتیجه |
|---|---|
| `v20.11.1` ≥ `18.0.0` | true |
| `v16.20.2` ≥ `18.0.0` | false |
| `18` ≥ `18.0.0` | true (نسخهٔ کوتاه با صفر پر می‌شود) |
| `نامعتبر` | باید «قابل خواندن نیست» گزارش شود، نه true |

**رفتار درست برای ورودی نامعتبر:** خطا (false با دلیل)، نه true. در غیر این صورت یک اسکریپت CI با نسخهٔ خالی «موفق» می‌شود.

## ۵. تنظیم هویت گیت

```bash
git config --global user.name "Saeed Shamsi"
git config --global user.email "you@example.com"
git config --list --show-origin
```

`--global` فقط برای ریپوهایی اعمال می‌شود که تنظیم محلی (`--local`) ندارند. اگر ریپویی قبلاً با هویت دیگری commit کرده باشد، باید `git config user.email ...` را داخل همان ریپو اجرا کنید (یا `git rebase --exec`/`filter-repo` برای تاریخچه، که کار خطرناکی است).

## ۶. ساختار پوشهٔ تست‌پذیر

```bash
mkdir -p regex-project/{src,exercises,solutions,project/solution}
```

اول `README.md` را بسازید: هدف پروژه و دستور اجرای تست‌ها را قبل از کد بنویسید. این کار باعث می‌شود ساختار پوشه‌ها از نیاز واقعی بیرون بیاید، نه برعکس.

## ۷. SSH در برابر Token

**SSH:**

```bash
ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub      # این را در GitHub → Settings → SSH keys اضافه کنید
ssh -T git@github.com
git remote set-url origin git@github.com:USER/REPO.git
```

**Token (HTTPS):**

```bash
git remote set-url origin https://github.com/USER/REPO.git
git push   # نام کاربری + Personal Access Token به‌جای رمز
```

| موضوع | SSH | Token |
|---|---|---|
| احراز هویت | کلید خصوصی روی سیستم | رشتهٔ محرمانه در credential store |
| مناسب CI | کلید deploy در secret | توکن در secret (رایج‌تر) |
| ابطال | حذف کلید از GitHub | revoke توکن |
| مزیت | بدون انقضای توکن، مناسب کار روزمره | محدودهٔ دسترسی دقیق، مناسب اتوماسیون |

برای CI معمولاً token (یا `GITHUB_TOKEN` خودکار) مناسب‌تر است، چون می‌توان آن را به یک ریپو و چند permission محدود کرد.

## ۸. اسکریپت بررسی محیط (پاسخ کدمحور)

```js
function checkEnvironment(versions) {
  const problems = [];
  for (const tool of ['node', 'python', 'git']) {
    if (!versions[tool]) problems.push(`${tool} نصب نیست`);
  }
  return problems;
}
```

و در نسخهٔ کامل (پروژهٔ این جلسه) اسکریپت با `process.exitCode = failed === 0 ? 0 : 1` تمام می‌شود.

**چرا کد خروج مهم است؟** ابزارهای اتوماسیون (CI، `&&`، Makefile، اسکریپت‌های shell) موفقیت را از کد خروج می‌فهمند. متن خروجی برای انسان است؛ کد خروج قرارداد ماشین است.
