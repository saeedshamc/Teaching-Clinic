// rect.c — Rectangle userdata برای Lua
#include <stdio.h>
#include <lua.h>
#include <lauxlib.h>
#include <lualib.h>

typedef struct {
    double width, height;
} Rect;

static int rect_new(lua_State *L) {
    Rect *r = (Rect *)lua_newuserdatauv(L, sizeof(Rect), 0);
    r->width = luaL_optnumber(L, 1, 0);
    r->height = luaL_optnumber(L, 2, 0);
    luaL_setmetatable(L, "Rect");
    return 1;
}

static int rect_get_width(lua_State *L) {
    Rect *r = (Rect *)luaL_checkudata(L, 1, "Rect");
    lua_pushnumber(L, r->width);
    return 1;
}

static int rect_get_height(lua_State *L) {
    Rect *r = (Rect *)luaL_checkudata(L, 1, "Rect");
    lua_pushnumber(L, r->height);
    return 1;
}

static int rect_area(lua_State *L) {
    Rect *r = (Rect *)luaL_checkudata(L, 1, "Rect");
    lua_pushnumber(L, r->width * r->height);
    return 1;
}

static int rect_perimeter(lua_State *L) {
    Rect *r = (Rect *)luaL_checkudata(L, 1, "Rect");
    lua_pushnumber(L, 2 * (r->width + r->height));
    return 1;
}

static int rect_set(lua_State *L) {
    Rect *r = (Rect *)luaL_checkudata(L, 1, "Rect");
    r->width = luaL_checknumber(L, 2);
    r->height = luaL_checknumber(L, 3);
    return 0;
}

static int rect_tostring(lua_State *L) {
    Rect *r = (Rect *)luaL_checkudata(L, 1, "Rect");
    lua_pushfstring(L, "Rect(%.1f x %.1f)", r->width, r->height);
    return 1;
}

static int rect_gc(lua_State *L) {
    Rect *r = (Rect *)luaL_checkudata(L, 1, "Rect");
    printf("[gc] Rect %.1fx%.1f destroyed\n", r->width, r->height);
    return 0;
}

static void register_rect(lua_State *L) {
    luaL_newmetatable(L, "Rect");
    lua_newtable(L);
    lua_pushcfunction(L, rect_get_width); lua_setfield(L, -2, "get_width");
    lua_pushcfunction(L, rect_get_height); lua_setfield(L, -2, "get_height");
    lua_pushcfunction(L, rect_area); lua_setfield(L, -2, "area");
    lua_pushcfunction(L, rect_perimeter); lua_setfield(L, -2, "perimeter");
    lua_pushcfunction(L, rect_set); lua_setfield(L, -2, "set");
    lua_setfield(L, -2, "__index");
    lua_pushcfunction(L, rect_tostring); lua_setfield(L, -2, "__tostring");
    lua_pushcfunction(L, rect_gc); lua_setfield(L, -2, "__gc");
    
    lua_newtable(L);
    lua_pushcfunction(L, rect_new); lua_setfield(L, -2, "new");
    lua_pushvalue(L, -2); lua_setfield(L, -2, "__index");
    lua_setmetatable(L, -2);
    lua_setglobal(L, "Rect");
}

int main() {
    lua_State *L = luaL_newstate();
    luaL_openlibs(L);
    register_rect(L);
    if (luaL_dofile(L, "test_rect.lua") != LUA_OK) {
        fprintf(stderr, "error: %s\n", lua_tostring(L, -1));
    }
    lua_close(L);
    return 0;
}
