-- جلسه ۷۹ — Mock و Stub
-- یک mini mock framework برای یادگیری مفهوم

print("=== Mock/Stub/Spy — مفاهیم ===\n")

-- === Stub: جایگزینی ساده ===
local function makeStub(returnValue)
  return function(...) return returnValue end
end

local original = { fetch = function() return "real data" end }
print("original.fetch():", original.fetch())

-- stub کردن
local stubbed = { fetch = makeStub("fake data") }
print("stubbed.fetch():", stubbed.fetch())

-- === Spy: wrap و ثبت فراخوانی ===
local function makeSpy(fn)
  local calls = {}
  local spy = {
    calls = calls,
    callCount = function() return #calls end,
    wasCalledWith = function(...)
      local args = {...}
      for _, call in ipairs(calls) do
        local match = true
        for i, a in ipairs(args) do
          if call[i] ~= a then match = false break end
        end
        if match then return true end
      end
      return false
    end
  }
  return setmetatable(spy, {__call = function(_, ...)
    table.insert(calls, {...})
    if fn then return fn(...) end
  end})
end

local real = function(a, b) return a + b end
local spy = makeSpy(real)

print("\nspy(2,3) =", spy(2, 3))
print("spy(5,5) =", spy(5, 5))
print("callCount:", spy.callCount())
print("wasCalledWith(2,3):", spy.wasCalledWith(2, 3))
print("wasCalledWith(10,10):", spy.wasCalledWith(10, 10))

-- === Mock: stub + expectation ===
local function makeMock(name)
  local m = { _name = name, _calls = {}, _returns = nil, _expects = nil }
  m.expects = function(self, method)
    return {
      with = function(_, ...)
        self._expects = {...}
        return self
      end,
      returns = function(_, val)
        self._returns = val
        return self
      end
    }
  end
  m.__index = function(t, k)
    if not rawget(t, k) then
      -- ساخت خودکار mock method
      t[k] = function(...)
        local args = {...}
        table.insert(t._calls, {method=k, args=args})
        return t._returns
      end
      return t[k]
    end
    return rawget(t, k)
  end
  return setmetatable(m, {__index = m.__index})
end

print("\n=== Mock example ===")
local mockDB = makeMock("db")
mockDB.expects(mockDB, "save").with("user1", {name="Ali"}).returns(true)

-- استفاده
local result = mockDB:save("user1", {name="Ali"})
print("save result:", result)
print("calls recorded:", #mockDB._calls)

-- === Dependency Injection ===
print("\n=== Dependency Injection ===")

local UserService = {}
UserService.__index = UserService
function UserService.new(db) return setmetatable({db=db}, UserService) end
function UserService:saveUser(user) return self.db:save(user) end
function UserService:getUser(id) return self.db:find(id) end

-- fake db برای تست
local fakeDB = {
  data = {},
  save = function(self, user) self.data[user.id] = user; return true end,
  find = function(self, id) return self.data[id] end
}

local svc = UserService.new(fakeDB)
svc:saveUser({id=1, name="Test"})
local found = svc:getUser(1)
print("found user:", found.name)

print("\nSESSION79-OK")
