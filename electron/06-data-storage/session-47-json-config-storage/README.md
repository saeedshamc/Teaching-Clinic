# جلسه ۴۷ — JSON و Config Storage

## اهداف یادگیری
- JSON file storage با fs
- config file patterns
- atomic writes (write to temp + rename)
- config validation
- environment-specific configs
- JSON5 و YAML (اختیاری)

## پیش‌نیازها
- جلسه ۴۶: safeStorage

## مدت زمان پیشنهادی
۴۰ دقیقه

## JSON Storage

```js
const fs = require("fs");
const path = require("path");

const CONFIG_PATH = path.join(app.getPath("userData"), "config.json");

function loadConfig() {
  try {
    return JSON.parse(fs.readFileSync(CONFIG_PATH, "utf8"));
  } catch {
    return getDefaults();
  }
}

function saveConfig(config) {
  const tmp = CONFIG_PATH + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(config, null, 2));
  fs.renameSync(tmp, CONFIG_PATH); // atomic
}
```

## Atomic Write

چرا `rename`؟ اگر برنامه وسط write کرش کند، فایل اصلی خراب نمی‌شود — فقط temp فایل ناقص می‌ماند.

## Config Validation

```js
const schema = {
  theme: { type: "string", enum: ["light", "dark"] },
  port: { type: "number", min: 1024, max: 65535 },
  debug: { type: "boolean" },
};

function validate(config) {
  for (const [key, rule] of Object.entries(schema)) {
    const val = config[key];
    if (rule.type === "string" && typeof val !== "string") throw new Error(`${key} must be string`);
    if (rule.enum && !rule.enum.includes(val)) throw new Error(`${key} invalid value`);
  }
}
```

## کد جلسه
`src/` — config manager

```bash
cd src && npm install && npm start
```

## خطاهای رایج
- write مستقیم روی فایل → corruption در crash
- JSON.parse بدون try-catch → crash روی corrupt file
- config بدون validation → runtime errors

## جمع‌بندی
- JSON برای config ساده
- atomic write برای safety
- validation برای integrity
- جلسه بعد: مرور Storage + Capstone
