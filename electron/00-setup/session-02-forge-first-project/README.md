# جلسه ۲ — VS Code و Electron Forge: اولین پروژه

## اهداف یادگیری
- نصب و تنظیم VS Code با افزونه‌های لازم
- ساخت پروژه با Electron Forge
- اجرای پروژه با `npm start`
- آشنایی با ساختار پروژه Forge
- اجرای اپ مینیمال بدون Forge
- DevTools و Hot Reload

## پیش‌نیازها
- جلسه ۱: Node.js نصب و تست شده

## مدت زمان پیشنهادی
۶۰–۹۰ دقیقه

## نصب VS Code

VS Code را از https://code.visualstudio.com دانلود و نصب کنید. سپس این افزونه‌ها را نصب کنید:

| افزونه | ID | کاربرد |
|---|---|---|
| ESLint | `dbaeumer.vscode-eslint` | لینت JavaScript/TypeScript |
| Prettier | `esbenp.prettier-vscode` | فرمت خودکار کد |
| Error Lens | `usernamehw.errorlens` | نمایش خطاها inline |
| GitLens | `eamodio.gitlens` | تاریخچه Git |
| JavaScript Debugger | `ms-vscode.js-debug` | دیباگ Node/Electron |

> در ویندوز: `Ctrl+Shift+X` برای باز کردن Extensions.

## دو راه برای شروع پروژه

### روش ۱: Electron Forge (توصیه‌شده)

Forge ابزار رسمی Electron برای scaffolding، build و packaging است.

```bash
npm install -g @electron-forge/cli
forge create my-app
cd my-app
npm start
```

Forge این ساختار را می‌سازد:

```
my-app/
├── package.json
├── forge.config.js
├── src/
│   ├── main.js          # Main Process
│   ├── index.js         # Renderer Process entry
│   ├── index.html
│   └── style.css
└── ...
```

### روش ۲: دستی (مینیمال — بدون Forge)

```bash
mkdir my-app && cd my-app
npm init -y
npm install --save-dev electron
```

سپس `main.js` و `index.html` بسازید و در `package.json` بنویسید:

```json
{
  "main": "main.js",
  "scripts": { "start": "electron ." }
}
```

```bash
npm start
```

## ساختار پروژه این جلسه

`src/` شامل یک پروژه Forge است با `forge.config.js` و `main.js`/`index.html` ساده. همچنین `src-minimal/` یک اپ مینیمال بدون Forge است.

## اجرای پروژه

```bash
cd src
npm install
npm start        # اجرای اپ
npm run package  # ساخت پکیج (برای تست build)
```

## DevTools و Hot Reload

- **DevTools**: `Ctrl+Shift+I` یا `F12` در پنجره اپ
- **Console در Main**: لاگ‌ها در ترمینالی که `npm start` را اجرا کردید چاپ می‌شوند
- **Hot Reload**: در Renderer با Vite (جلسه ۲۶) می‌آید؛ بدون Vite باید دستی reload کنید

## خطاهای رایج

| خطا | علت | راه‌حل |
|---|---|---|
| `Cannot find module 'electron'` | npm install نشده | `npm install` |
| پنجره سفید | path اشتباه به index.html | `path.join(__dirname, 'index.html')` |
| `npm start` کاری نمی‌کند | `main` در package.json اشتباه | باید به فایل main اشاره کند |

## جمع‌بندی

- VS Code + ESLint + Prettier
- Electron Forge برای scaffolding و packaging
- `npm start` برای اجرا
- جلسه بعد: Git و GitHub
