-- bitfield.lua — Bit Field Packer
local Bitfield = {}
Bitfield.__index = Bitfield

function Bitfield.new(fields)
  -- fields: {name1={bits=8}, name2={bits=16}, ...}
  return setmetatable({_fields = fields, _packed = 0}, Bitfield)
end

function Bitfield:pack(values)
  local result = 0
  local shift = 0
  for name, field in pairs(self._fields) do
    local value = values[name] or 0
    result = result | ((value & ((1 << field.bits) - 1)) << shift)
    shift = shift + field.bits
  end
  self._packed = result
  return result
end

function Bitfield:unpack(packed)
  packed = packed or self._packed
  local result = {}
  local shift = 0
  for name, field in pairs(self._fields) do
    local mask = (1 << field.bits) - 1
    result[name] = (packed >> shift) & mask
    shift = shift + field.bits
  end
  return result
end

function Bitfield:get(name)
  local field = self._fields[name]
  if not field then return nil end
  -- محاسبه shift
  local shift = 0
  for fname, f in pairs(self._fields) do
    if fname == name then break end
    shift = shift + f.bits
  end
  local mask = (1 << field.bits) - 1
  return (self._packed >> shift) & mask
end

function Bitfield:set(name, value)
  local field = self._fields[name]
  if not field then return false end
  local shift = 0
  for fname, f in pairs(self._fields) do
    if fname == name then break end
    shift = shift + f.bits
  end
  local mask = ((1 << field.bits) - 1) << shift
  self._packed = (self._packed & ~mask) | ((value & ((1 << field.bits) - 1)) << shift)
  return true
end

return Bitfield
