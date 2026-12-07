-- embed_demo.c — Embedding Lua in C
// کامپایل: gcc -o embed_demo embed_demo.c -llua5.4 -lm -ldl
#include <stdio.h>
#include <lua.h>
#include <lauxlib.h>
#include <lualib.h>

// C function: add دو عدد
static int c_add(lua_State *L) {
    int a = luaL_checkinteger(L, 1);
    int b = luaL_checkinteger(L, 2);
    lua_pushinteger(L, a + b);
    return 1;  // تعداد خروجی‌ها
}

// C function: greeting
static int c_greet(lua_State *L) {
    const char *name = luaL_checkstring(L, 1);
    lua_pushfstring(L, "Hello, %s!", name);
    return 1;
}

// C function: خواندن config
static int c_get_config(lua_State *L) {
    lua_newtable(L);
    lua_pushstring(L, "localhost");
    lua_setfield(L, -2, "host");
    lua_pushinteger(L, 8080);
    lua_setfield(L, -2, "port");
    lua_pushboolean(L, 1);
    lua_setfield(L, -2, "debug");
    return 1;
}

int main() {
    // ۱. ساخت state
    lua_State *L = luaL_newstate();
    if (!L) {
        fprintf(stderr, "failed to create state\n");
        return 1;
    }
    luaL_openlibs(L);
    
    // ۲. ثبت C functions
    lua_pushcfunction(L, c_add);
    lua_setglobal(L, "c_add");
    
    lua_pushcfunction(L, c_greet);
    lua_setglobal(L, "c_greet");
    
    lua_pushcfunction(L, c_get_config);
    lua_setglobal(L, "c_get_config");
    
    // ۳. اجرای فایل Lua
    if (luaL_dofile(L, "script.lua") != LUA_OK) {
        fprintf(stderr, "lua error: %s\n", lua_tostring(L, -1));
        lua_pop(L, 1);
    }
    
    // ۴. فراخوانی تابع Lua از C
    lua_getglobal(L, "lua_add");
    if (lua_isfunction(L, -1)) {
        lua_pushinteger(L, 10);
        lua_pushinteger(L, 20);
        if (lua_pcall(L, 2, 1, 0) == LUA_OK) {
            printf("lua_add(10,20) = %d\n", lua_tointeger(L, -1));
            lua_pop(L, 1);
        }
    } else {
        lua_pop(L, 1);
    }
    
    lua_close(L);
    printf("done\n");
    return 0;
}
