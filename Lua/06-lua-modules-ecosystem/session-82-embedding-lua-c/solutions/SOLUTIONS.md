# پاسخ تمرین‌های جلسه ۸۴

## آسان
```bash
# نیاز به lua5.4 dev headers
# Ubuntu: sudo apt install liblua5.4-dev
gcc -o embed_demo embed_demo.c -llua5.4 -lm -ldl
./embed_demo
```

### ۲. C function جدید
```c
static int c_multiply(lua_State *L) {
    int a = luaL_checkinteger(L, 1);
    int b = luaL_checkinteger(L, 2);
    lua_pushinteger(L, a * b);
    return 1;
}
// ثبت: lua_pushcfunction(L, c_multiply); lua_setglobal(L, "c_multiply");
```

## متوسط
```c
if (lua_pcall(L, nargs, nresults, 0) != LUA_OK) {
    fprintf(stderr, "error: %s\n", lua_tostring(L, -1));
}
```

## سخت
```c
// iterate table
lua_pushnil(L);
while (lua_next(L, -2) != 0) {
    // key at -2, value at -1
    lua_pop(L, 1); // remove value, keep key
}
```
