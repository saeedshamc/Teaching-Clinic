-- validator.lua — Validation Framework
local Validator = {}
Validator.__index = Validator

local function makeError(field, rule, message)
  return {field=field, rule=rule, message=message}
end

function Validator.new()
  return setmetatable({_rules = {}, _errors = {}}, Validator)
end

function Validator:rule(field, name, fn, message)
  self._rules[field] = self._rules[field] or {}
  table.insert(self._rules[field], {name=name, fn=fn, message=message})
  return self
end

-- predefined rules
function Validator:required(field)
  return self:rule(field, "required", function(v)
    return v ~= nil and v ~= ""
  end, "is required")
end
function Validator:string(field)
  return self:rule(field, "string", function(v) return type(v) == "string" end, "must be string")
end
function Validator:number(field)
  return self:rule(field, "number", function(v) return type(v) == "number" end, "must be number")
end
function Validator:min(field, min)
  return self:rule(field, "min", function(v)
    if type(v) == "number" then return v >= min end
    if type(v) == "string" then return #v >= min end
    return false
  end, "must be >= " .. min)
end
function Validator:max(field, max)
  return self:rule(field, "max", function(v)
    if type(v) == "number" then return v <= max end
    if type(v) == "string" then return #v <= max end
    return false
  end, "must be <= " .. max)
end
function Validator:email(field)
  return self:rule(field, "email", function(v)
    return type(v) == "string" and v:match("^[%w%.]+@[%w%.]+$") ~= nil
  end, "invalid email")
end

function Validator:validate(data)
  self._errors = {}
  for field, rules in pairs(self._rules) do
    local value = data[field]
    for _, rule in ipairs(rules) do
      local ok, err = pcall(rule.fn, value)
      if not ok or not err then
        -- rule.fn returns boolean, but we stored message in rule
        local msg = rule.message or "validation failed"
        table.insert(self._errors, makeError(field, rule.name, msg))
      end
    end
  end
  return #self._errors == 0, self._errors
end

function Validator:errors()
  return self._errors
end

return Validator
