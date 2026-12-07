local Vault = {}
Vault.__index = Vault

local function xor(str, key)
  local result = {}
  for i = 1, #str do
    local b = str:byte(i)
    local k = key:byte((i - 1) % #key + 1)
    result[i] = string.char(b ~ k)
  end
  return table.concat(result)
end

function Vault.new(password)
  local data = {}
  local log = {}
  return setmetatable({_pw = password}, {
    __index = function(t, k)
      if k == "store" then
        return function(key, value)
          data[key] = xor(value, t._pw)
          table.insert(log, "store:" .. key)
        end
      elseif k == "retrieve" then
        return function(key)
          if data[key] then
            table.insert(log, "retrieve:" .. key)
            return xor(data[key], t._pw)
          end
          return nil
        end
      elseif k == "audit" then
        return function() return log end
      end
      return Vault[k]
    end,
    __newindex = function(t, k, v)
      if k == "_pw" or k == "data" or k == "log" then error("private") end
      rawset(t, k, v)
    end
  })
end

local vault = Vault.new("secret123")
vault.store("password", "hunter2")
vault.store("api_key", "abc123")
print("password:", vault.retrieve("password"))
print("api_key:", vault.retrieve("api_key"))
print("audit:")
for _, entry in ipairs(vault.audit()) do print(" ", entry) end
print("DONE")
