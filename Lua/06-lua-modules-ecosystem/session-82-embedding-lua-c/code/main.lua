-- جلسه ۸۴ — Embedding Lua در C (شبیه‌سازی)
-- مفاهیم C API را در Lua نشان می‌دهد

print("=== Embedding Lua in C — Concepts ===\n")

-- === lua_State lifecycle ===
print("lua_State lifecycle:")
print("  luaL_newstate()  — ایجاد state")
print("  luaL_openlibs()  — باز کردن کتابخانه‌ها")
print("  lua_close()      — پاک‌سازی")

-- === Stack simulation ===
print("\nStack operations (simulated):")
local stack = {}
local function push(v) table.insert(stack, v) end
local function pop() return table.remove(stack) end
local function top() return stack[#stack] end

push("hello")
push(42)
push(3.14)
print("  pushed 3 items, top =", top())
print("  pop:", pop())
print("  pop:", pop())
print("  pop:", pop())
print("  stack empty:", #stack == 0)

-- === C function registration ===
print("\nC function registration:")
print("  lua_pushcfunction(L, fn)")
print("  lua_setglobal(L, \"name\")")
print("  → در Lua: name(args)")

-- شبیه‌سازی: C function در Lua
local cfunctions = {}
local function registerCFunction(name, fn)
  cfunctions[name] = fn
  _G[name] = fn
end

registerCFunction("c_add", function(a, b) return a + b end)
registerCFunction("c_greet", function(name) return "Hello, " .. name .. "!" end)

print("  c_add(2,3) =", c_add(2, 3))
print("  c_greet('World') =", c_greet("World"))

-- === Calling Lua from C ===
print("\nCalling Lua from C (simulated):")
local luaFunctions = {}
local function luaSetGlobal(name, fn) luaFunctions[name] = fn end
local function luaCall(name, ...)
  local fn = luaFunctions[name]
  if fn then return fn(...) end
  return nil
end

luaSetGlobal("multiply", function(a, b) return a * b end)
luaSetGlobal("get_config", function() return {debug=true, port=8080} end)

print("  multiply(4,5) =", luaCall("multiply", 4, 5))
local config = luaCall("get_config")
print("  config.debug =", config.debug, "port =", config.port)

print("\n=== C API Reference ===")
print("lua_pushstring, lua_pushinteger, lua_pushnumber, lua_pushboolean")
print("lua_tostring, lua_tointeger, lua_tonumber, lua_toboolean")
print("lua_getglobal, lua_setglobal, lua_getfield, lua_setfield")
print("lua_call, lua_pcall (safe call)")
print("luaL_checkinteger, luaL_checkstring, luaL_checknumber")
print("luaL_newstate, luaL_openlibs, lua_close")

print("\nSESSION84-OK")
