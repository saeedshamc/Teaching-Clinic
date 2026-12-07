# جلسه ۸۹ — Capstone: Plugin System

## اهداف یادگیری
- معماری plugin-based
- dynamic loading با loadfile/dofile
- plugin lifecycle (load, init, update, unload)
- sandboxing با environments
- dependency management بین pluginها

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۸

## معماری

```
app/
├── main.lua          — core app
├── plugins/
│   ├── plugin_a.lua  — plugin definitions
│   └── plugin_b.lua
└── plugin_loader.lua — loader
```

## Plugin Interface

```lua
-- plugins/myplugin.lua
return {
  name = "myplugin",
  version = "1.0",
  dependencies = {},
  
  init = function(app) ... end,
  update = function(app, dt) ... end,
  shutdown = function(app) ... end,
}
```

## کد این جلسه

`code/plugin_loader.lua` — loader کامل.
`code/main.lua` — دمو با چند plugin.
`plugins/` — نمونه pluginها.
`project/solution/` — نسخهٔ نهایی.
