local Node = {}
Node.__index = Node
function Node.new(name) return setmetatable({name=name}, Node) end
function Node:type() return "node" end
function Node:size() return 0 end
function Node:describe() return self:type() .. ": " .. self.name end

local File = setmetatable({}, {__index = Node})
File.__index = File
function File.new(name, size) return setmetatable({name=name, _size=size}, File) end
function File:type() return "file" end
function File:size() return self._size end

local TextFile = setmetatable({}, {__index = File})
TextFile.__index = TextFile
function TextFile.new(name, size, encoding)
  return setmetatable({name=name, _size=size, encoding=encoding or "utf-8"}, TextFile)
end
function TextFile:type() return "text file" end
function TextFile:describe()
  return File.describe(self) .. " (" .. self.encoding .. ")"
end

local Directory = setmetatable({}, {__index = Node})
Directory.__index = Directory
function Directory.new(name)
  return setmetatable({name=name, _children={}}, Directory)
end
function Directory:type() return "directory" end
function Directory:add(child) table.insert(self._children, child) end
function Directory:size()
  local total = 0
  for _, c in ipairs(self._children) do total = total + c:size() end
  return total
end
function Directory:describe()
  return Node.describe(self) .. " (" .. #self._children .. " items, " .. self:size() .. " bytes)"
end

-- تست
local root = Directory.new("root")
root:add(TextFile.new("readme.txt", 1024, "utf-8"))
root:add(File.new("logo.png", 5120))
local sub = Directory.new("src")
sub:add(TextFile.new("main.lua", 2048))
root:add(sub)

print(root:describe())
for _, c in ipairs(root._children) do
  print(" -", c:describe())
end
print("DONE")
