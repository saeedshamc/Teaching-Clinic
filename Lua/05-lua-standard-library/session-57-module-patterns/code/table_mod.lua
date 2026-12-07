-- table_mod.lua — module با state
local M = {_data = {}}
function M.set(k, v) M._data[k] = v end
function M.get(k) return M._data[k] end
function M.keys()
  local r = {}
  for k in pairs(M._data) do table.insert(r, k) end
  return r
end
return M
