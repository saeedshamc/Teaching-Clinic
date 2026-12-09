# جلسه ۲۷ — React در Electron

## اهداف یادگیری
- React + Vite در Electron
- `@vitejs/plugin-react`
- React components با IPC
- Hooks برای state management
- contextBridge در React app
- الگوهای رایج React-Electron

## پیش‌نیازها
- جلسه ۲۶: Vite در Electron
- آشنایی با React

## مدت زمان پیشنهادی
۶۰ دقیقه

## ساختار React-Electron

```
src/
├── src/
│   ├── main/index.js       # Electron main
│   ├── preload/index.js    # contextBridge
│   └── renderer/           # React app (Vite)
│       ├── index.html
│       ├── src/
│       │   ├── App.jsx
│       │   ├── main.jsx
│       │   └── components/
│       └── package.json
```

## vite config با React

```js
import react from "@vitejs/plugin-react";
export default defineConfig({
  renderer: { plugins: [react()] },
});
```

## IPC در React

```jsx
// preload.js
contextBridge.exposeInMainWorld("electronAPI", {
  getData: () => ipcRenderer.invoke("get-data"),
});

// App.jsx
function App() {
  const [data, setData] = useState(null);
  useEffect(() => {
    window.electronAPI.getData().then(setData);
  }, []);
  return <div>{data}</div>;
}
```

## کد جلسه
`src/` — React app کامل با task manager

```bash
cd src && npm install && npm run dev
```

## خطاهای رایج
- فراموش کردن `type="module"` در script tag
- import مسیر اشتباه برای preload (`../preload/index.js`)
- React state که با IPC sync نمی‌شود → از useEffect استفاده کنید

## جمع‌بندی
- React + Vite = renderer استاندارد
- IPC از طریق window.electronAPI
- hooks برای async data
- جلسه بعد: Vue در Electron
