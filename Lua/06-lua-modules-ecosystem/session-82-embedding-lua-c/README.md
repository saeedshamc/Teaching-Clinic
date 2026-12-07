# جلسه ۸۴ — Embedding Lua در C

## اهداف یادگیری
- lua_State و lifecycle
- push/pop مقادیر
- اجرای کد Lua از C
- اتصال C functions به Lua

## پیش‌نیازها
- C basics
- جلسه‌های ۱ تا ۸۳

## چرا Embedding؟

- بازی‌ها: Lua برای game logic، C برای performance
- سیستم‌های embedde: configuration scripting
- plugin systems: extensibility

## ساختار پایه

```c
#include <lua.h>
#include <lauxlib.h>
#include <lualib.h>

int main() {
  lua_State *L = luaL_newstate();  // ساخت state
  luaL_openlibs(L);               // باز کردن stdlib
  
  // اجرای فایل
  if (luaL_dofile(L, "script.lua") != LUA_OK) {
    fprintf(stderr, "error: %s\n", lua_tostring(L, -1));
  }
  
  lua_close(L);  // پاک‌سازی
  return 0;
}
```

## Push/Pop

```c
lua_pushstring(L, "hello");   // پوش به stack
lua_pushinteger(L, 42);
lua_pushnumber(L, 3.14);
lua_pushboolean(L, 1);
lua_pushnil(L);

const char *s = lua_tostring(L, -1);  // pop/convert
int n = lua_tointeger(L, -1);
double d = lua_tonumber(L, -1);

lua_pop(L, 3);  // حذف ۳ مورد از stack
```

## اجرای تابع Lua از C

```c
// فرض: global function "add" در Lua تعریف شده
lua_getglobal(L, "add");
lua_pushinteger(L, 2);
lua_pushinteger(L, 3);
lua_call(L, 2, 1);  // ۲ آرگومان، ۱ خروجی
int result = lua_tointeger(L, -1);
lua_pop(L, 1);
```

## C Function در Lua

```c
static int my_add(lua_State *L) {
  int a = luaL_checkinteger(L, 1);
  int b = luaL_checkinteger(L, 2);
  lua_pushinteger(L, a + b);
  return 1;  // تعداد خروجی‌ها
}

// ثبت
lua_pushcfunction(L, my_add);
lua_setglobal(L, "c_add");
```

## کامپایل

```bash
gcc -o app app.c -I/usr/include/lua5.4 -llua5.4 -lm -ldl
# ویندوز: لینک با lua54.lib
```

## کد این جلسه

`c/embed_demo.c` — مثال کامل C.
`lua/script.lua` — اسکریپت Lua.
`code/main.lua` — شبیه‌سازی مفهوم در Lua.
