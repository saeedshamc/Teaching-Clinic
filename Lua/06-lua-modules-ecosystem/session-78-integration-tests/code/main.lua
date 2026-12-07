-- جلسه ۸۰ — Integration Test و Fixture

print("=== Integration Testing ===\n")

-- === Database شبیه‌سازی‌شده ===
local DB = {}
DB.__index = DB

function DB.new()
  return setmetatable({tables = {}, data = {}}, DB)
end

function DB:createTable(name, schema)
  self.tables[name] = schema
  self.data[name] = {}
end

function DB:insert(table, row)
  if not self.data[table] then self.data[table] = {} end
  table.insert(self.data[table], row)
  row._id = #self.data[table]
  return row._id
end

function DB:find(table, id)
  for _, row in ipairs(self.data[table] or {}) do
    if row._id == id then return row end
  end
end

function DB:findAll(table)
  return self.data[table] or {}
end

function DB:query(table, predicate)
  local result = {}
  for _, row in ipairs(self.data[table] or {}) do
    if predicate(row) then table.insert(result, row) end
  end
  return result
end

function DB:clear(table)
  self.data[table] = {}
end

function DB:clearAll()
  self.data = {}
end

-- === Repository ===
local UserRepo = {}
UserRepo.__index = UserRepo

function UserRepo.new(db) return setmetatable({db=db}, UserRepo) end
function UserRepo:create(user)
  user.created_at = os.time()
  return self.db:insert("users", user)
end
function UserRepo:find(id) return self.db:find("users", id) end
function UserRepo:findByEmail(email)
  local results = self.db:query("users", function(u) return u.email == email end)
  return results[1]
end
function UserRepo:all() return self.db:findAll("users") end

-- === Integration Tests ===
local function test(name, fn)
  local ok, err = pcall(fn)
  if ok then print("  PASS: " .. name)
  else print("  FAIL: " .. name .. " — " .. tostring(err)) end
end
local function eq(a, b, msg)
  if a ~= b then error((msg or "assert") .. ": expected " .. tostring(b) .. " got " .. tostring(a)) end
end

print("describe('UserRepo integration')")

-- fixture data
local fixture = {
  {name="Ali", email="ali@test.com", role="admin"},
  {name="Sara", email="sara@test.com", role="user"},
  {name="Reza", email="reza@test.com", role="user"},
}

test("create and find user", function()
  local db = DB.new()
  db:createTable("users", {})
  local repo = UserRepo.new(db)
  
  local id = repo:create({name="Test", email="test@test.com"})
  local user = repo:find(id)
  eq(user.name, "Test")
  eq(user.created_at ~= nil, true)
end)

test("findByEmail", function()
  local db = DB.new()
  db:createTable("users", {})
  local repo = UserRepo.new(db)
  for _, u in ipairs(fixture) do repo:create(u) end
  
  local user = repo:findByEmail("sara@test.com")
  eq(user.name, "Sara")
end)

test("findByEmail not found", function()
  local db = DB.new()
  db:createTable("users", {})
  local repo = UserRepo.new(db)
  for _, u in ipairs(fixture) do repo:create(u) end
  
  eq(repo:findByEmail("nobody@test.com"), nil)
end)

test("all users", function()
  local db = DB.new()
  db:createTable("users", {})
  local repo = UserRepo.new(db)
  for _, u in ipairs(fixture) do repo:create(u) end
  eq(#repo:all(), 3)
end)

test("clear and verify empty", function()
  local db = DB.new()
  db:createTable("users", {})
  local repo = UserRepo.new(db)
  repo:create({name="X", email="x@x.com"})
  eq(#repo:all(), 1)
  db:clear("users")
  eq(#repo:all(), 0)
end)

print("\n=== ساختار fixture ===")
print([[
-- spec/fixtures/users.lua
return {
  {id=1, name="Ali", email="ali@test.com", role="admin"},
  {id=2, name="Sara", email="sara@test.com", role="user"},
}

-- spec/user_repo_spec.lua
local db = require("db")
local UserRepo = require("user_repo")
local fixtures = require("spec.fixtures.users")

describe("UserRepo", function()
  local repo
  before_each(function()
    db:clearAll()
    for _, u in ipairs(fixtures) do db:insert("users", u) end
    repo = UserRepo.new(db)
  end)
  ...
end)
]])

print("\nSESSION80-OK")
