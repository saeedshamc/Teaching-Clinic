-- multi_mod.lua — multiple returns (به‌صورت table — require چند return را حفظ نمی‌کند)
local M = {}
function M.alpha() print("alpha called") end
function M.beta() print("beta called") end
return M
