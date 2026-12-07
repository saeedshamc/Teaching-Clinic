-- پروژهٔ جلسه ۲۰ — Book Manager کامل
local books = {}
local filename = "books.txt"

local function load()
  local f = io.open(filename, "r")
  if not f then return end
  for line in f:lines() do
    local title, author, year, pages = line:match("(.+)|(.+)|(%d+)|(%d+)")
    if title then
      table.insert(books, {title=title, author=author, year=tonumber(year), pages=tonumber(pages)})
    end
  end
  f:close()
end

local function save()
  local f = io.open(filename, "w")
  for _, b in ipairs(books) do
    f:write(string.format("%s|%s|%d|%d\n", b.title, b.author, b.year, b.pages))
  end
  f:close()
end

local function add()
  io.write("Title: ") local title = io.read()
  io.write("Author: ") local author = io.read()
  io.write("Year: ") local year = tonumber(io.read())
  io.write("Pages: ") local pages = tonumber(io.read())
  table.insert(books, {title=title, author=author, year=year, pages=pages})
  print("Added!")
end

local function list()
  for i, b in ipairs(books) do
    print(string.format("%d. %s by %s (%d, %d pages)", i, b.title, b.author, b.year, b.pages))
  end
end

local function search()
  io.write("Search: ") local q = io.read():lower()
  for i, b in ipairs(books) do
    if b.title:lower():find(q) or b.author:lower():find(q) then
      print(i, b.title, b.author)
    end
  end
end

local function delete()
  io.write("Index: ") local i = tonumber(io.read())
  if i and i >= 1 and i <= #books then
    table.remove(books, i)
    print("Deleted!")
  else
    print("Invalid!")
  end
end

local function stats()
  local totalPages = 0
  for _, b in ipairs(books) do totalPages = totalPages + b.pages end
  print("Total books:", #books)
  print("Total pages:", totalPages)
  if #books > 0 then
    print("Avg pages:", totalPages / #books)
  end
end

load()
while true do
  print("\n1.Add 2.List 3.Search 4.Delete 5.Stats 6.Save 7.Exit")
  io.write("Choice: ")
  local c = io.read()
  if c == "1" then add()
  elseif c == "2" then list()
  elseif c == "3" then search()
  elseif c == "4" then delete()
  elseif c == "5" then stats()
  elseif c == "6" then save() print("Saved!")
  elseif c == "7" then save() print("Bye!") break
  else print("Invalid!") end
end
