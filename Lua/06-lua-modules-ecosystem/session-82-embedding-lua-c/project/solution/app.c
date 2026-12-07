// app.c — Config-driven app
#include <stdio.h>
#include <lua.h>
#include <lauxlib.h>
#include <lualib.h>

static int c_log(lua_State *L) {
    const char *msg = luaL_checkstring(L, 1);
    printf("[LOG] %s\n", msg);
    return 0;
}

static int c_get_env(lua_State *L) {
    const char *name = luaL_checkstring(L, 1);
    const char *val = getenv(name);
    if (val) lua_pushstring(L, val);
    else lua_pushnil(L);
    return 1;
}

int main() {
    lua_State *L = luaL_newstate();
    luaL_openlibs(L);
    
    // register C functions
    lua_pushcfunction(L, c_log); lua_setglobal(L, "c_log");
    lua_pushcfunction(L, c_get_env); lua_setglobal(L, "c_get_env");
    
    // run Lua config
    if (luaL_dofile(L, "config.lua") != LUA_OK) {
        fprintf(stderr, "error: %s\n", lua_tostring(L, -1));
        return 1;
    }
    
    // call Lua functions
    lua_getglobal(L, "get_setting");
    lua_pushstring(L, "database.host");
    if (lua_pcall(L, 1, 1, 0) == LUA_OK) {
        printf("database.host = %s\n", lua_tostring(L, -1));
        lua_pop(L, 1);
    }
    
    lua_getglobal(L, "get_setting");
    lua_pushstring(L, "app.name");
    if (lua_pcall(L, 1, 1, 0) == LUA_OK) {
        printf("app.name = %s\n", lua_tostring(L, -1));
        lua_pop(L, 1);
    }
    
    lua_close(L);
    return 0;
}
