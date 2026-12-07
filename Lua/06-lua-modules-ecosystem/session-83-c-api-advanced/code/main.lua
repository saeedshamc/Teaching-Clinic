-- جلسه ۸۵ — C API Advanced (شبیه‌سازی)

print("=== C API Advanced — Concepts ===\n")

-- === Registry simulation ===
print("Registry (references):")
local registry = {}
local refCount = 0

local function ref(value)
  refCount = refCount + 1
  registry[refCount] = value
  return refCount
end

local function unref(id)
  registry[id] = nil
end

local function getRef(id) return registry[id] end

local myTable = {name="test", value=42}
local id = ref(myTable)
print("  stored table at ref", id)
print("  retrieved:", getRef(id).name)
unref(id)
print("  after unref:", getRef(id))

-- === Userdata simulation ===
print("\nUserdata (C structs exposed to Lua):")
local Point = {}
Point.__index = Point

function Point.new(x, y)
  return setmetatable({x=x or 0, y=y or 0}, Point)
end

function Point:getX() return self.x end
function Point:getY() return self.y end
function Point:move(dx, dy) self.x = self.x + dx; self.y = self.y + dy end
function Point:__tostring() return string.format("Point(%d, %d)", self.x, self.y) end

local p = Point.new(10, 20)
print("  " .. tostring(p))
print("  getX:", p:getX(), "getY:", p:getY())
p:move(5, -3)
print("  after move:", tostring(p))

-- === Coroutine from C ===
print("\nCoroutine API:")
local co = coroutine.create(function()
  print("  coroutine started")
  local val = coroutine.yield("paused")
  print("  coroutine resumed with:", val)
  return "done"
end)

local ok, status = coroutine.resume(co)
print("  first resume:", ok, status)
local ok2, result = coroutine.resume(co, "input")
print("  second resume:", ok2, result)
print("  status:", coroutine.status(co))

-- === Memory management ===
print("\nMemory management:")
print("  lua_newuserdata — C memory")
print("  __gc metamethod — cleanup")
print("  luaL_ref/unref — reference counting")
print("  Lua GC handles Lua objects automatically")

print("\n=== C API Advanced Reference ===")
print("lua_newuserdatauv(L, size, nuvalues)")
print("luaL_checkudata(L, idx, tname)")
print("luaL_newmetatable(L, tname)")
print("luaL_ref(L, idx) / luaL_unref(L, idx, ref)")
print("lua_newthread(L) — coroutine")
print("lua_resume(co, from, nargs) — Lua 5.4")
print("lua_getiuservalue / lua_setiuservalue")
print("lua_setmetatable / lua_getmetatable")

print("\nSESSION85-OK")
