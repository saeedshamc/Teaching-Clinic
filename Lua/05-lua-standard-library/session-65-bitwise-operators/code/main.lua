-- جلسه ۶۵ — Bitwise Operators

print("=== basic bitwise ===")
local a, b = 5, 3
print("a =", a, "b =", b)
print("a & b (AND):", a & b)
print("a | b (OR):", a | b)
print("a ~ b (XOR):", a ~ b)
print("~a (NOT):", ~a)
print("a << 1:", a << 1)
print("a >> 1:", a >> 1)

print("\n=== binary representation ===")
local function toBinary(n)
  if n == 0 then return "0" end
  local bits = {}
  while n > 0 do
    table.insert(bits, 1, n % 2)
    n = math.floor(n / 2)
  end
  return table.concat(bits)
end
print("5 =", toBinary(5))
print("3 =", toBinary(3))
print("5 & 3 =", toBinary(5 & 3))
print("5 | 3 =", toBinary(5 | 3))

print("\n=== flags/permissions ===")
local PERM = {READ=1, WRITE=2, EXEC=4, DELETE=8}
local function hasPerm(perms, perm)
  return (perms & perm) ~= 0
end
local function addPerm(perms, perm)
  return perms | perm
end
local function removePerm(perms, perm)
  return perms & ~perm
end

local userPerms = PERM.READ | PERM.WRITE
print("user perms:", userPerms)
print("can read:", hasPerm(userPerms, PERM.READ))
print("can write:", hasPerm(userPerms, PERM.WRITE))
print("can exec:", hasPerm(userPerms, PERM.EXEC))

userPerms = addPerm(userPerms, PERM.EXEC)
print("after add exec:", userPerms)
print("can exec now:", hasPerm(userPerms, PERM.EXEC))

userPerms = removePerm(userPerms, PERM.WRITE)
print("after remove write:", userPerms)
print("can write now:", hasPerm(userPerms, PERM.WRITE))

print("\n=== bit masks ===")
local value = 0xDEADBEEF
print("value:", string.format("0x%X", value))
print("lower byte:", string.format("0x%02X", value & 0xFF))
print("upper byte:", string.format("0x%02X", (value >> 24) & 0xFF))

print("\n=== set/get specific bit ===")
local function setBit(n, pos)
  return n | (1 << pos)
end
local function clearBit(n, pos)
  return n & ~(1 << pos)
end
local function getBit(n, pos)
  return (n >> pos) & 1
end
local num = 0
num = setBit(num, 0)
num = setBit(num, 3)
num = setBit(num, 7)
print("num:", num, "binary:", toBinary(num))
print("bit 0:", getBit(num, 0))
print("bit 1:", getBit(num, 1))
print("bit 3:", getBit(num, 3))
num = clearBit(num, 3)
print("after clear bit 3:", toBinary(num))

print("\n=== hash function ===")
local function simpleHash(str)
  local hash = 0
  for i = 1, #str do
    hash = hash ~ str:byte(i)
    hash = hash * 31
  end
  return hash & 0x7FFFFFFF
end
print("hash 'hello':", simpleHash("hello"))
print("hash 'world':", simpleHash("world"))

print("\nSESSION65-OK")
