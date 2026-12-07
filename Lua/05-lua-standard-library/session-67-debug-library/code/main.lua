-- جلسه ۶۷ — debug library

print("=== debug.traceback ===")
local function foo()
  print(debug.traceback("called from foo"))
end
local function bar() foo() end
local function baz() bar() end
baz()

print("\n=== debug.getinfo ===")
local function testFunc(a, b)
  return a + b
end
local info = debug.getinfo(testFunc)
print("name:", info.name)
print("what:", info.what)
print("nups:", info.nups)
print("isvararg:", info.isvararg)

print("\n=== getinfo با level ===")
local function levelTest()
  local i = 1
  while debug.getinfo(i) do
    local inf = debug.getinfo(i)
    print("level", i, ":", inf.name or "?", inf.short_src, inf.currentline)
    i = i + 1
  end
end
levelTest()

print("\n=== debug.getlocal ===")
local function localsTest()
  local x = 10
  local y = 20
  local z = 30
  local i = 1
  while true do
    local name, value = debug.getlocal(1, i)
    if not name then break end
    print("local", i, name, "=", value)
    i = i + 1
  end
end
localsTest()

print("\n=== debug.sethook (line hook) ===")
local counter = 0
debug.sethook(function(event, line)
  if event == "line" then
    counter = counter + 1
    if counter <= 5 then print("line", line) end
  end
end, "l")
local a = 1
local b = 2
local c = a + b
local d = c * 2
debug.sethook()
print("lines executed:", counter)

print("\n=== debug.getmetatable ===")
local mt = {__index = {x = 1}}
local t = setmetatable({}, mt)
local real_mt = debug.getmetatable(t)
print("got metatable:", real_mt == mt)

print("\n=== debug.setupvalue ===")
local function makeCounter()
  local count = 0
  return function() count = count + 1; return count end
end
local c = makeCounter()
c(); c()
local upvalue = debug.getupvalue(c, 1)
print("upvalue:", upvalue)

print("\n=== debug.getregistry ===")
local reg = debug.getregistry()
print("registry type:", type(reg))

print("\nSESSION67-OK")
