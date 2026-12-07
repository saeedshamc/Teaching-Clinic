-- جلسه ۵۹ — io files

print("=== write file ===")
local f = assert(io.open("test.txt", "w"))
f:write("line 1\n")
f:write("line 2\n")
f:write("line 3\n")
f:close()
print("written")

print("\n=== read all ===")
local f2 = assert(io.open("test.txt", "r"))
local content = f2:read("*a")
f2:close()
print(content)

print("\n=== read line by line ===")
local f3 = assert(io.open("test.txt", "r"))
for line in f3:lines() do
  print("line:", line)
end
f3:close()

print("\n=== append ===")
local f4 = assert(io.open("test.txt", "a"))
f4:write("appended line\n")
f4:close()

local f5 = assert(io.open("test.txt", "r"))
print("after append:")
for line in f5:lines() do print(" ", line) end
f5:close()

print("\n=== read specific ===")
local f6 = assert(io.open("test.txt", "r"))
local l1 = f6:read("l")  -- line
local n1 = f6:read("n")  -- number
local rest = f6:read("*a")
f6:close()
print("line:", l1)
print("number:", n1)
print("rest:", rest)

print("\n=== file exists check ===")
local f7 = io.open("nonexistent.txt", "r")
print("nonexistent:", f7)
if f7 then f7:close() end

print("\n=== write binary ===")
local bf = assert(io.open("binary.dat", "wb"))
bf:write(string.char(0x48, 0x65, 0x6C, 0x6C, 0x6F))  -- "Hello"
bf:close()
local br = assert(io.open("binary.dat", "rb"))
local bin = br:read("*a")
br:close()
print("binary:", bin, #bin)

os.remove("test.txt")
os.remove("binary.dat")

print("\nSESSION59-OK")
