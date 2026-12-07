# پاسخ تمرین‌های جلسه ۲۰

## آسان

### ۱. addBook
```lua
local function addBook(title, author, year, pages)
  table.insert(books, {title=title, author=author, year=year, pages=pages})
end
```

### ۲. listBooks
```lua
for i, b in ipairs(books) do
  print(i, b.title, b.author)
end
```

## متوسط

### ۳. searchBooks
```lua
for i, b in ipairs(books) do
  if string.find(b.title:lower(), query:lower()) then
    print(i, b.title)
  end
end
```

### ۴. deleteBook
```lua
table.remove(books, index)
```

## سخت

### ۵. Save/Load
```lua
local function save(filename)
  local f = io.open(filename, "w")
  for _, b in ipairs(books) do
    f:write(string.format("%s|%s|%d|%d\n", b.title, b.author, b.year, b.pages))
  end
  f:close()
end
```

### ۶. Menu
```lua
while true do
  print("1. Add 2. List 3. Search 4. Delete 5. Exit")
  local choice = io.read()
  -- ...
end
```
