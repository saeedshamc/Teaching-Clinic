// advanced.c — C API Advanced Examples
#include <stdio.h>
#include <string.h>
#include <lua.h>
#include <lauxlib.h>
#include <lualib.h>

// === Userdata: Point ===
typedef struct {
    double x, y;
} Point;

static int point_new(lua_State *L) {
    Point *p = (Point *)lua_newuserdatauv(L, sizeof(Point), 0);
    p->x = luaL_optnumber(L, 1, 0);
    p->y = luaL_optnumber(L, 2, 0);
    luaL_setmetatable(L, "Point");
    return 1;
}

static int point_get_x(lua_State *L) {
    Point *p = (Point *)luaL_checkudata(L, 1, "Point");
    lua_pushnumber(L, p->x);
    return 1;
}

static int point_get_y(lua_State *L) {
    Point *p = (Point *)luaL_checkudata(L, 1, "Point");
    lua_pushnumber(L, p->y);
    return 1;
}

static int point_move(lua_State *L) {
    Point *p = (Point *)luaL_checkudata(L, 1, "Point");
    double dx = luaL_checknumber(L, 2);
    double dy = luaL_checknumber(L, 3);
    p->x += dx;
    p->y += dy;
    return 0;
}

static int point_tostring(lua_State *L) {
    Point *p = (Point *)luaL_checkudata(L, 1, "Point");
    lua_pushfstring(L, "Point(%.1f, %.1f)", p->x, p->y);
    return 1;
}

static int point_gc(lua_State *L) {
    Point *p = (Point *)luaL_checkudata(L, 1, "Point");
    printf("[gc] Point destroyed at (%.1f, %.1f)\n", p->x, p->y);
    return 0;
}

// === Registry: store/retrieve ===
static int store_value(lua_State *L) {
    // arg1: key, arg2: value
    const char *key = luaL_checkstring(L, 1);
    lua_pushvalue(L, 2);  // copy value
    lua_setfield(L, LUA_REGISTRYINDEX, key);
    return 0;
}

static int get_value(lua_State *L) {
    const char *key = luaL_checkstring(L, 1);
    lua_getfield(L, LUA_REGISTRYINDEX, key);
    return 1;
}

// === Coroutine control ===
static int resume_coroutine(lua_State *L) {
    lua_State *co = lua_newthread(L);  // creates coroutine on stack
    // push function to run
    lua_pushvalue(L, 1);  // function arg
    int status = lua_resume(co, L, 1, NULL);
    if (status == LUA_OK || status == LUA_YIELD) {
        // results are on co's stack
        lua_xmove(co, L, 1);
        return 1;
    }
    return luaL_error(L, "coroutine error");
}

static void register_point(lua_State *L) {
    luaL_newmetatable(L, "Point");
    
    // methods table
    lua_newtable(L);
    lua_pushcfunction(L, point_get_x); lua_setfield(L, -2, "get_x");
    lua_pushcfunction(L, point_get_y); lua_setfield(L, -2, "get_y");
    lua_pushcfunction(L, point_move); lua_setfield(L, -2, "move");
    lua_setfield(L, -2, "__index");
    
    lua_pushcfunction(L, point_tostring); lua_setfield(L, -2, "__tostring");
    lua_pushcfunction(L, point_gc); lua_setfield(L, -2, "__gc");
    
    // module table
    lua_newtable(L);
    lua_pushcfunction(L, point_new); lua_setfield(L, -2, "new");
    lua_pushvalue(L, -2); lua_setfield(L, -2, "__index");  // metatable
    lua_setmetatable(L, -2);
    lua_setglobal(L, "Point");
}

int main() {
    lua_State *L = luaL_newstate();
    luaL_openlibs(L);
    
    register_point(L);
    
    // registry functions
    lua_pushcfunction(L, store_value); lua_setglobal(L, "store_value");
    lua_pushcfunction(L, get_value); lua_setglobal(L, "get_value");
    lua_pushcfunction(L, resume_coroutine); lua_setglobal(L, "resume_coroutine");
    
    if (luaL_dofile(L, "advanced.lua") != LUA_OK) {
        fprintf(stderr, "error: %s\n", lua_tostring(L, -1));
    }
    
    lua_close(L);
    return 0;
}
