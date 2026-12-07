-- جلسه ۶۰ — io.lines و فایل‌های بزرگ

print("=== ساخت فایل تست بزرگ ===")
local f = assert(io.open("big.txt", "w"))
for i = 1, 10000 do
  f:write(string.format("line %d: some data here\n", i))
end
f:close()
print("created 10000 lines")

print("\n=== io.lines شمارش ===")
local count = 0
for _ in io.lines("big.txt") do
  count = count + 1
end
print("total lines:", count)

print("\n=== یافتن خطوط خاص ===")
local found = 0
local i = 0
for line in io.lines("big.txt") do
  i = i + 1
  if line:match("line 5000") or line:match("line 9999") then
    print("found:", i, line)
    found = found + 1
  end
end
print("found count:", found)

print("\n=== processing با accumulator ===")
local total = 0
for line in io.lines("big.txt") do
  local num = line:match("line (%d+)")
  if num then total = total + tonumber(num) end
end
print("sum of line numbers:", total)

print("\n=== early termination ===")
local lines_read = 0
for line in io.lines("big.txt") do
  lines_read = lines_read + 1
  if lines_read >= 100 then break end
end
print("read only:", lines_read, "lines (early break)")

print("\n=== io.lines با file handle ===")
local fh = assert(io.open("big.txt", "r"))
local n = 0
for line in fh:lines() do
  n = n + 1
  if n <= 3 then print("line:", line) end
end
fh:close()
print("total via handle:", n)

os.remove("big.txt")
print("\nSESSION60-OK")
