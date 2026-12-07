-- جلسه ۷۶ — LuaRocks
-- اگر luarocks نصب باشد می‌توانید پکیج واقعی نصب کنید:
--   luarocks install luasocket
-- این مثال بدون وابستگی خارجی کار می‌کند.

print("=== LuaRocks — مدیریت پکیج ===")

-- بررسی luarocks
local handle = io.popen("luarocks --version 2>&1")
local version = handle and handle:read("*a") or ""
handle:close()
print("luarocks:", version:match("[^\r\n]+") or "not found")

-- شبیه‌سازی لیست پکیج‌های نصب‌شده
print("\n=== پکیج‌های شناخته‌شده ===")
local known = {
  "busted", "luasocket", "lua-cjson", "inspect", "argparse",
  "penlight", "luv", "dkjson", "lua-resty-http"
}
for _, pkg in ipairs(known) do
  print("  " .. pkg)
end

-- تلاش برای require کردن پکیج اختیاری
print("\n=== بررسی پکیج‌های اختیاری ===")
local optional = {"cjson", "socket", "inspect", "argparse"}
for _, mod in ipairs(optional) do
  local ok, m = pcall(require, mod)
  print(string.format("  %-10s %s", mod, ok and "installed" or "not installed"))
end

-- JSON با stdlib (بدون cjson)
print("\n=== JSON با stdlib ===")
local function toJSON(t)
  -- encoder ساده برای demo
  return "{...}"
end
print("اگر lua-cjson نصب باشد: " .. tostring(pcall(require, "cjson")))

-- rockspec ساختاری
print("\n=== ساختار rockspec ===")
local rockspec = [[
package = "myapp"
version = "1.0-1"
source = { url = "git://github.com/user/myapp.git" }
description = { summary = "My App", license = "MIT" }
dependencies = { "lua >= 5.4", "busted" }
build = { type = "builtin", modules = { ["myapp"] = "myapp.lua" } }
]]
print(rockspec)

print("\nدستورات:\n  luarocks install <pkg>\n  luarocks remove <pkg>\n  luarocks list\n  luarocks search <query>")

print("\nSESSION76-OK")
