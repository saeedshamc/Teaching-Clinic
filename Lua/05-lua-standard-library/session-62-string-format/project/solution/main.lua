-- پروژهٔ جلسه ۶۲ — تست report formatter
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Formatter = require("report_formatter")

local f = Formatter.new({
  {name="Name", width=12, align="left"},
  {name="Age", width=5, align="right", format="%d"},
  {name="Score", width=8, align="right", format="%.1f"},
  {name="Grade", width=8, align="center"},
})

f:addRow({Name="Ali", Age=30, Score=95.5, Grade="A"})
f:addRow({Name="Sara", Age=25, Score=88.2, Grade="B"})
f:addRow({Name="Reza", Age=35, Score=92.1, Grade="A"})
f:addRow({Name="Maryam", Age=28, Score=97.8, Grade="A+"})

print(f:render())
print("DONE")
