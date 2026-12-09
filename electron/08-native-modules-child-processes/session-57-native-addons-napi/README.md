# جلسه ۵۷ — Native Addons با N-API

## اهداف یادگیری
- Native Node.js addons چیست
- `node-gyp` برای build
- N-API برای stability
- `node-addon-api` C++ wrapper
- prebuild-install برای binary distribution
- security considerations

## پیش‌نیازها
- جلسه ۵۶: utilityProcess
- دانش C++ و build tools

## مدت زمان پیشنهادی
۶۰ دقیقه

## چرا Native Addons؟

برای performance-critical code که JS کافی نیست (crypto، image processing، hardware access).

## ساختار پروژه

```
native-addon/
├── binding.gyp          # node-gyp config
├── src/
│   └── addon.cc         # C++ source
├── package.json
└── index.js             # JS wrapper
```

## binding.gyp

```python
{
  "targets": [{
    "target_name": "my_addon",
    "sources": ["src/addon.cc"],
    "include_dirs": ["<!@(node -p \"require('node-addon-api').include\")"]
  }]
}
```

## N-API Basics (C++)

```cpp
#include <napi.h>

Napi::Value Hello(const Napi::CallbackInfo& info) {
  Napi::Env env = info.Env();
  return Napi::String::New(env, "Hello from native!");
}

Napi::Object Init(Napi::Env env, Napi::Object exports) {
  exports.Set("hello", Napi::Function::New(env, Hello));
  return exports;
}

NODE_API_MODULE(my_addon, Init)
```

## Build

```bash
npm install node-addon-api node-gyp
node-gyp rebuild  # یا npm run build
```

## کد جلسه
`src/` — native addon ساده + JS wrapper

```bash
cd src && npm install && npm run build && npm start
```

## خطاهای رایج
- node-gyp بدون build tools → error
- ABI mismatch بین Node versions → rebuild لازم
- memory leaks در C++ → crash

## جمع‌بندی
- N-API برای stable ABI
- node-gyp برای build
- prebuild برای distribution
- جلسه بعد: Sidecar با Python
