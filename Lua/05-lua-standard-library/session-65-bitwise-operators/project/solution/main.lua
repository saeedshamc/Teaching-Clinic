-- پروژهٔ جلسه ۶۵ — تست bitfield
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Bitfield = require("bitfield")

local bf = Bitfield.new({
  type = {bits = 4},
  flags = {bits = 8},
  value = {bits = 16},
  reserved = {bits = 4},
})

local packed = bf:pack({type=5, flags=0xAB, value=12345, reserved=0})
print("packed:", string.format("0x%08X", packed))

local unpacked = bf:unpack()
print("type:", unpacked.type)
print("flags:", string.format("0x%02X", unpacked.flags))
print("value:", unpacked.value)
print("reserved:", unpacked.reserved)

bf:set("type", 10)
print("after set type=10:", bf:get("type"))
print("DONE")
