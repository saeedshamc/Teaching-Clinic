# پاسخ تمرین‌های جلسه ۸۵

## آسان
```bash
gcc -o advanced advanced.c -llua5.4 -lm -ldl
./advanced
```

### ۲. userdata جدید
```c
typedef struct { double x, y, z; } Vector3;
// مشابه Point pattern
```

## متوسط
```c
// registry برای cache
int ref = luaL_ref(L, LUA_REGISTRYINDEX);
// بعداً: lua_rawgeti(L, LUA_REGISTRYINDEX, ref);
```

## سخت
```c
// coroutine: lua_newthread + lua_resume + lua_yield
// light userdata: lua_pushlightuserdata (no GC)
```
