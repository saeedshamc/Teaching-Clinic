# جلسه ۸۵ — C API پیشرفته

## اهداف یادگیری
- registry و references
- userdata و metatables در C
- coroutine از C
- memory management

## پیش‌نیازها
- جلسه ۸۴

## Registry

محل ذخیرهٔ مراجع C در Lua state:

```c
// ذخیرهٔ یک مقدار در registry
int ref = luaL_ref(L, LUA_REGISTRYINDEX);
// برگرداندن
lua_rawgeti(L, LUA_REGISTRYINDEX, ref);
// آزاد کردن
luaL_unref(L, LUA_REGISTRYINDEX, ref);
```

## Userdata

```c
typedef struct {
    int x, y;
    char name[64];
} Point;

// ساخت userdata
Point *p = (Point *)lua_newuserdatauv(L, sizeof(Point), 0);
p->x = 10; p->y = 20;

// متد روی userdata
static int point_get_x(lua_State *L) {
    Point *p = (Point *)luaL_checkudata(L, 1, "Point");
    lua_pushinteger(L, p->x);
    return 1;
}
```

## Metatable برای userdata

```c
// ساخت metatable
luaL_newmetatable(L, "Point");

// __index
lua_newtable(L);
lua_pushcfunction(L, point_get_x);
lua_setfield(L, -2, "get_x");
lua_setfield(L, -2, "__index");

// __gc (garbage collection)
lua_pushcfunction(L, point_gc);
lua_setfield(L, -2, "__gc");

// __tostring
lua_pushcfunction(L, point_tostring);
lua_setfield(L, -2, "__tostring");
```

## Coroutine از C

```c
lua_State *co = lua_newthread(L);  // ساخت coroutine
// resume
lua_pushvalue(L, -1);  // copy function
lua_resume(co, L, 1, &nresults);  // 5.4 API
// یا lua_resume(co, L, nargs)
```

## کد این جلسه

`code/main.lua` — شبیه‌سازی مفاهیم.
`c/advanced.c` — مثال‌های C پیشرفته.
