-- demo_mod.lua — برای تست package.loaded
local M = {_data = {}}
function M.set(k, v) M._data[k] = v end
function M.get(k) return M._data[k] end
return M
