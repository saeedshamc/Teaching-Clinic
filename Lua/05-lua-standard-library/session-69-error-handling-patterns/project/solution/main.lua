-- پروژهٔ جلسه ۶۹ — تست validator
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Validator = require("validator")
local v = Validator.new()

v:required("name")
  :string("name")
  :min("name", 2)
  :max("name", 50)
  :required("email")
  :email("email")
  :required("age")
  :number("age")
  :min("age", 0)
  :max("age", 150)

local valid_data = {name="Ali Ahmadi", email="ali@test.com", age=30}
local ok, errors = v:validate(valid_data)
print("valid data:", ok)
if not ok then
  for _, e in ipairs(errors) do
    print(" ", e.field, e.rule, e.message)
  end
end

local invalid_data = {name="A", email="not-an-email", age=-5}
local ok2, errors2 = v:validate(invalid_data)
print("\ninvalid data:", ok2)
for _, e in ipairs(errors2) do
  print(" ", e.field, e.rule, e.message)
end
print("DONE")
