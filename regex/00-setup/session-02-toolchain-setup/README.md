# جلسهٔ ۲ — نصب و راه‌اندازی ابزارها

## اهداف یادگیری

- Node.js و Python را روی Windows، Linux و macOS نصب و بررسی کنید.
- VS Code را نصب کنید و Find & Replace حالت regex را راه بیندازید.
- `grep`، `sed` و `ripgrep` را در ترمینال اجرا کنید (و بدانید در ویندوز با PowerShell یا WSL چه تفاوتی هست).
- Git را نصب و هویت خود را تنظیم کنید و اولین ریپازیتوری را با commit و push بسازید.
- یک ساختار پوشهٔ تست‌پذیر بسازید و اولین الگو را در JavaScript و Python اجرا کنید.

## پیش‌نیازها

- جلسهٔ ۱ (مفهوم regex، متن ثابت، متاکاراکتر، `.`، `\d`، `^`).
- دسترسی به ترمینال با اجازهٔ نصب نرم‌افزار.

## مدت زمان پیشنهادی

۱۲۰ دقیقه: ۳۰ دقیقه نصب، ۴۵ دقیقه ترمینال و ویرایشگر، ۴۵ دقیقه Git و اولین پروژه.

---

## ۱. Node.js

**Windows**

1. از [nodejs.org](https://nodejs.org) نسخهٔ **LTS** را دانلود کنید (نصب‌کنندهٔ `.msi`).
2. نصب را با گزینه‌های پیش‌فرض ادامه دهید (npm هم نصب می‌شود).
3. ترمینال را **ببندید و دوباره باز کنید** و بررسی کنید:

```powershell
node -v
npm -v
```

**Linux (Debian/Ubuntu)** — روش پیشنهادی NodeSource:

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v && npm -v
```

**macOS** با Homebrew:

```bash
brew install node
node -v
```

> اگر `node -v` پیام «command not found» داد، به‌احتمال زیاد ترمینال قدیمی باز است یا PATH به‌روز نشده. ترمینال را کامل ببندید و از نو باز کنید.

## ۲. Python

**Windows**

1. از [python.org](https://python.org) نسخهٔ 3.12+ را دانلود کنید.
2. در صفحهٔ اول نصب، تیک **Add python.exe to PATH** را بزنید (مهم‌ترین گزینه).
3. بررسی:

```powershell
py -3 --version
py -3 -m pip --version
```

`py` (Python Launcher) روی ویندوز مطمئن‌تر از `python` است؛ چون `python` ممکن است به Microsoft Store اشاره کند.

**Linux**

```bash
sudo apt-get install -y python3 python3-pip
python3 --version
```

**macOS**

```bash
brew install python
python3 --version
```

نصب pytest (برای تست‌های این دوره):

```bash
py -3 -m pip install --upgrade pytest     # Windows
python3 -m pip install --upgrade pytest   # Linux/macOS
```

## ۳. VS Code و Find با regex

۱. از [code.visualstudio.com](https://code.visualstudio.com) نصب کنید.
۲. یک پوشه را باز کنید (`File → Open Folder`).
۳. `Ctrl+H` برای Replace، سپس دکمهٔ `.*` را روشن کنید (یا `Alt+R`).
۴. در فیلد Find الگو و در Replace از `$1`، `$2` برای گروه‌ها استفاده کنید.

تمرین سریع: در یک فایل متنی چند تاریخ `2026-12-07` بسازید و با Find `(\d{4})-(\d{2})-(\d{2})` و Replace `$3/$2/$1` آن‌ها را به `07/12/2026` تبدیل کنید.

## ۴. ترمینال: `grep`، `sed`، `ripgrep`

**Linux/macOS/Git Bash** این‌ها از قبل هستند (یا با `apt install ripgrep`/`brew install ripgrep` نصب می‌شوند).

**Windows** دو گزینه:

| گزینه | مزیت | معادل grep |
|---|---|---|
| PowerShell | بدون نصب اضافه | `Select-String` (موتور .NET) |
| WSL | همان ابزارهای لینوکس | `grep`، `sed`، `awk`، `rg` |
| Git Bash | همراه Git نصب می‌شود | `grep`، `sed`، `awk` |

نمونه‌ها:

```bash
grep -n '^ERROR' app.log            # خطوطی که با ERROR شروع می‌شوند
grep -oP '\d{4}-\d{2}-\d{2}' app.log # استخراج تاریخ‌ها (PCRE)
sed -E 's/[[:space:]]+$//' file.txt  # حذف فاصله‌های انتهای خط
rg -n 'TODO' src/                    # جستجوی کد با ریپ‌گریپ
```

```powershell
Select-String -Path .\app.log -Pattern '^ERROR'
```

> نکتهٔ مهم: `grep` بدون `-E` از سینتکس BRE استفاده می‌کند و `\d` را نمی‌شناسد. برای `\d` یا `-P` بزنید (PCRE) یا از `[0-9]` استفاده کنید. جزئیات در جلسهٔ ۳۳.

## ۵. Git

**Windows:** از [git-scm.com](https://git-scm.com) نصب کنید (Git Bash هم همراه آن است).

**Linux:** `sudo apt-get install -y git`
**macOS:** `brew install git` (یا `xcode-select --install`)

تنظیم هویت (همان چیزی که در تاریخچهٔ commit می‌بینید):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --list --show-origin
```

### ساخت ریپو و اتصال به GitHub

**با SSH:**

```bash
ssh-keygen -t ed25519 -C "you@example.com"
# Enter برای مسیر پیش‌فرض، سپس یک passphrase
cat ~/.ssh/id_ed25519.pub
# محتوا را در GitHub → Settings → SSH and GPG keys → New SSH key اضافه کنید
ssh -T git@github.com
```

**با Personal Access Token (HTTPS):**

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token.
2. حداقل دسترسی `repo` را بدهید و توکن را **یک بار** کپی کنید.
3. هنگام `git push`، نام کاربری را بزنید و به‌جای رمز، توکن را paste کنید.
4. برای ذخیره: `git config --global credential.helper manager` (ویندوز) یا `store`/`osxkeychain`.

**اولین commit و push:**

```bash
mkdir regex-lab && cd regex-lab
git init
printf '# regex-lab\n' > README.md
git add README.md
git commit -m "chore: initial commit"
git branch -M main
git remote add origin git@github.com:USERNAME/regex-lab.git
git push -u origin main
```

## ۶. ساختار پوشهٔ تست‌پذیر

```
regex-lab/
├── README.md
├── src/            # کد و الگوها
├── exercises/      # صورت تمرین‌ها
├── solutions/      # پاسخ + تست
└── project/
    └── solution/   # پاسخ پروژه
```

قاعده: **هر پوشه‌ای که کد دارد، تست هم دارد.** تست‌ها را کنار کد بگذارید تا اجرای‌شان یک دستور باشد.

## ۷. اولین الگو در دو زبان

```js
// first.js
const pattern = '\\d\\d\\d\\d-\\d\\d-\\d\\d';
const text = 'جلسهٔ اول در 2026-12-07 برگزار شد.';
console.log(new RegExp(pattern).exec(text)[0]); // "2026-12-07"
```

```python
# first.py
import re
pattern = r"\d\d\d\d-\d\d-\d\d"
text = "جلسهٔ اول در 2026-12-07 برگزار شد."
print(re.search(pattern, text).group(0))  # 2026-12-07
```

تفاوت مهم: در JavaScript رشتهٔ معمولی، `\d` باید `\\d` نوشته شود (چون `\` در رشته escape است). در Python با پیشوند `r` (raw string) این مشکل را حذف می‌کنیم.

## ۸. کد این جلسه و خروجی واقعی

```bash
cd src
node demo.js
py -3 demo.py
```

خروجی واقعی هر دو (روی همین سیستم):

```text
=== بررسی محیط ===
node: v24.20.0 ✓
python: 3.14.2 ✓
git: git version 2.47.1 ✓
همه‌چیز آماده است.
کد خروج پیشنهادی: 0

=== اولین الگو ===
متن: جلسهٔ اول در 2026-12-07 برگزار شد.
الگو: \d\d\d\d-\d\d-\d\d
match: "2026-12-07"
```

و پروژه (`project/solution`) روی سیستم واقعی:

```text
=== بررسی محیط ===
node: v24.20.0 ✓
python: Python 3.14.2 ✓
git: git version 2.56.0.windows.2 ✓
همه‌چیز آماده است.
```

```text
$ node setup-check.js; echo $?
0
```

### جزءبه‌جزء منطق نسخه

| بخش | کار |
|---|---|
| `text.match(/\d+/g)` | همهٔ دنباله‌های رقم را جدا می‌کند: `"v24.20.0"` → `["24","20","0"]` |
| `.slice(0, 3)` | حداکثر سه بخش (major.minor.patch) |
| `versionAtLeast` | مقایسهٔ عددی بخش‌به‌بخش، با پر کردن صفر برای نسخهٔ کوتاه |
| `process.exitCode` | قرارداد ماشین برای موفق/ناموفق |

## ۹. خطاهای رایج و نکات حرفه‌ای

1. **فراموش کردن تیک Add to PATH در نصب Python (ویندوز)** → `py` کار می‌کند ولی `python` نه.
2. **باز نکردن مجدد ترمینال بعد از نصب** → `command not found` الکی.
3. **استفاده از `npm` برای همه‌چیز** → برای اجرای یک اسکریپت سادهٔ Node نیازی به `package.json` نیست؛ `node file.js` کافی است.
4. **commit با هویت اشتباه** → قبل از اولین commit، `git config --list --show-origin` را چک کنید.
5. **push با رمز GitHub** → از ۲۰۲۱ رمز کار نمی‌کند؛ Token یا SSH لازم است.
6. **نصب نسخهٔ غیر LTS Node** → برای دوره LTS کافی و پایدارتر است.
7. **اجرای `grep 'a+'`** → در BRE معنایش «a و بعد +» است، نه «یک یا چند a». `grep -E 'a+'`.

## ۱۰. Legacy: محیط‌های قدیمی

- در **cmd.exe** قدیمی، `grep`/`sed` وجود ندارد؛ `findstr` هست ولی سینتکس regex آن بسیار محدود است (`findstr /R`).
- **PowerShell 5.1** (ویندوز ۱۰) از موتور .NET استفاده می‌کند: `(?<name>...)` دارد ولی `\d` فقط اسکی نیست — در .NET، `\d` به‌طور پیش‌فرض ارقام یونیکد را هم می‌گیرد. یعنی همان الگو در PowerShell و JavaScript نتیجهٔ متفاوت می‌دهد.
- **Git Bash** نسخهٔ MSYS2 از `grep`/`sed` است؛ رفتار BRE/ERE آن با GNU لینوکس یکی است، ولی مسیرها (`/c/Users/...`) متفاوت‌اند.
- `py` launcher در ویندوز ۳٫۳ به بعد اضافه شد؛ در نصب‌های قدیمی‌تر باید `python` یا مسیر کامل را استفاده کنید.

## ۱۱. جمع‌بندی و جلسهٔ بعد

- محیط حرفه‌ای: Node + Python + Git + VS Code + یک ترمینال با `grep`/`sed`/`rg`.
- هر تست را با یک دستور اجرا کنید: `node --test` و `py -3 -m pytest -q`.
- کد خروج را جدی بگیرید؛ CI با آن کار می‌کند.
- SSH برای کار روزمره، Token برای اتوماسیون.

**جلسهٔ بعد:** مبانی واقعی regex — متن ثابت، متاکاراکترها، و اینکه escape دقیقاً چه کاری می‌کند (فاز ۱، `01-basics`).

## ساختار این جلسه

```
session-02-toolchain-setup/
├── README.md
├── src/
│   ├── toolchain.js / toolchain.test.js / demo.js
│   └── toolchain.py / test_toolchain.py / demo.py
├── exercises/EXERCISES.md
├── solutions/            # SOLUTIONS.md + کد و تست
└── project/
    ├── PROJECT.md
    └── solution/         # setup-check.js، setup_check.py و تست‌ها
```

## اجرای تست‌ها

```bash
node --test          # 15 تست
py -3 -m pytest -q   # 15 تست
```
