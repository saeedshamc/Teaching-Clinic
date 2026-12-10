# دورهٔ کامل Electron — ۱۰۰ جلسه ✅

> **وضعیت: کامل شد** — هر ۱۰۰ جلسه با طرح درس فارسی، کد اجراشونده، تمرین، پاسخ و پروژه تحویل شده است. جزئیات در `PROGRESS.md`.

دوره‌ای عملی و پروژه‌محور برای ساخت اپلیکیشن دسکتاپ با Electron، از نصب Node.js تا انتشار با آپدیت خودکار. پوشش کامل روش‌های مدرن و Legacy/منسوخ‌شده.

## فازها

| فاز | پوشه | جلسات | موضوع |
|---|---|---|---|
| ۱ | `00-setup` + `01-js-ts-node-prerequisites` | ۱–۹ | راه‌اندازی محیط، JS/TS/Node/npm |
| ۲ | `02-electron-fundamentals` + `03-ipc-preload` | ۱۰–۲۴ | معماری Electron، BrowserWindow، IPC، preload |
| ۳ | `04-ui-renderer` | ۲۵–۳۲ | UI رندرر: Vite، React/Vue، Tailwind، Frameless، RTL |
| ۴ | `05-native-desktop-features` | ۳۳–۴۲ | Menu، Tray، Notification، Dialog، Shortcut، Deep Link |
| ۵ | `06-data-storage` + `07-networking-backend` | ۴۳–۵۳ | Store، SQLite، safeStorage، fetch، WebSocket، سرور محلی |
| ۶ | `08-native-modules-child-processes` + `09-security` | ۵۴–۶۷ | child_process، Worker، N-API، Sidecar، امنیت |
| ۷ | `10-testing-debugging` + `11-performance` | ۶۸–۷۷ | تست، Playwright، دیباگ، Logging، Performance |
| ۸ | `12-packaging-distribution` | ۷۸–۸۵ | electron-builder، ASAR، NSIS/MSI/DMG/AppImage، Signing |
| ۹ | `13-auto-update-cicd` + `14-legacy-electron` | ۸۶–۹۴ | auto-update، CI/CD، remote module، الگوهای قدیمی |
| ۱۰ | `15-advanced-topics` + `99-capstone-projects` | ۹۵–۱۰۰ | WebContentsView، Offscreen، i18n، پروژه‌های نهایی |

## فهرست کامل جلسات

### فاز ۱ — Setup و پیش‌نیازها (۱–۹)
1. Electron چیست و معماری آن + نصب Node.js
2. VS Code + Electron Forge + اولین پروژه
3. Git و GitHub + اولین commit
4. JavaScript مدرن (ES2020+)
5. TypeScript
6. Async/Await و Promises
7. npm و package.json عمیق
8. Node.js: fs، path، process
9. Node.js: events، streams، buffers

### فاز ۲ — مبانی Electron و IPC (۱۰–۲۴)
10. معماری Main/Renderer و اولین اپ
11. BrowserWindow عمیق
12. چرخه‌ی عمر app
13. ساختار پروژه و DevTools
14. Process Model
15. webContents و navigation events
16. Session/Partition و چند پنجره
17. مرور + Capstone مبانی
18. Preload و contextBridge
19. ipcRenderer.send/on
20. ipcMain.on
21. invoke/handle (request-response)
22. IPC تایپ‌دار
23. MessagePort و MessageChannel
24. امنیت IPC + Capstone

### فاز ۳ — رابط کاربری رندرر (۲۵–۳۲)
25. HTML/CSS در رندرر
26. Vite در Electron
27. React در Electron
28. Vue در Electron
29. Tailwind CSS
30. Dark Mode و Theme
31. Frameless Window و Titlebar سفارشی
32. RTL و رابط فارسی + مرور

### فاز ۴ — قابلیت‌های بومی دسکتاپ (۳۳–۴۲)
33. Menu
34. Tray
35. Notification
36. Dialog
37. Clipboard
38. Global Shortcut
39. Drag & Drop فایل
40. shell و Utility
41. Protocol و Deep Link
42. مدیریت چند پنجره

### فاز ۵ — ذخیره‌سازی و شبکه (۴۳–۵۳)
43. electron-store
44. SQLite با better-sqlite3
45. IndexedDB در رندرر
46. فایل و safeStorage (رمزنگاری)
47. JSON/Config storage
48. مرور Storage + Capstone
49. fetch و net module
50. WebSocket client
51. سرور محلی (Express) در main
52. REST و حالت Offline
53. مرور Networking + Capstone

### فاز ۶ — ماژول‌های بومی و امنیت (۵۴–۶۷)
54. child_process (spawn/exec)
55. Worker Threads
56. utilityProcess
57. Native Addons با N-API
58. Sidecar با Python
59. Sidecar با Go/Rust + SerialPort
60. مرور Native Modules
61. Context Isolation و Sandbox
62. CSP و Permissions
63. nodeIntegration و Fuses
64. محتوای ریموت و امنیت
65. اعتبارسنجی IPC
66. زنجیره‌ی تامین (Supply Chain)
67. Security Audit Capstone

### فاز ۷ — تست، دیباگ و Performance (۶۸–۷۷)
68. Vitest برای unit test
69. Jest و Mocking
70. Playwright برای Electron
71. دیباگ Main و Renderer
72. Logging و Error Tracking
73. Capstone Testing
74. بهینه‌سازی زمان راه‌اندازی
75. Memory Profiling
76. بهینه‌سازی Renderer و Bundle
77. Capstone Performance

### فاز ۸ — بسته‌بندی و توزیع (۷۸–۸۵)
78. electron-builder مقدمه
79. electron-builder پیکربندی عمیق
80. ASAR و Integrity
81. NSIS/MSI ویندوز
82. DMG مک
83. AppImage/deb/rpm لینوکس
84. Code Signing
85. Notarization و Capstone Packaging

### فاز ۹ — آپدیت خودکار و Legacy (۸۶–۹۴)
86. electron-updater مبانی
87. سرور آپدیت
88. GitHub Actions CI
89. بیلد چندسیستم‌عاملی و Release
90. Capstone Auto-update
91. Legacy: remote module
92. Legacy: nodeIntegration و IPC قدیمی
93. Legacy: electron-packager و مهاجرت
94. Breaking Changes و Migration

### فاز ۱۰ — پیشرفته و Capstone (۹۵–۱۰۰)
95. WebContentsView
96. Offscreen Rendering و Accessibility
97. i18n و بومی‌سازی
98. Capstone: اپ یادداشت
99. Capstone: ابزار سیستمی
100. Capstone نهایی: اپ تولیدی با آپدیت خودکار

## ساختار هر جلسه

```
session-XX-title/
├── README.md        # طرح درس کامل
├── src/             # پروژه‌ی کامل و اجراشدنی
├── exercises/EXERCISES.md
├── solutions/SOLUTIONS.md
└── project/PROJECT.md + solution/
```

## پیش‌نیاز
- Node.js 20+ و npm
- آشنایی مقدماتی با JavaScript
- Git
