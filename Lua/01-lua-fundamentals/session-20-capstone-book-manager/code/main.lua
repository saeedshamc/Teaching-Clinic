-- جلسه ۲۰ — Capstone: Book Manager (ساده)
local books = {}

local function addBook(title, author, year, pages)
  table.insert(books, {
    title = title,
    author = author,
    year = year,
    pages = pages
  })
end

local function listBooks()
  print("\n=== Books ===")
  for i, b in ipairs(books) do
    print(string.format("%d. %s by %s (%d, %d pages)", i, b.title, b.author, b.year, b.pages))
  end
end

local function searchBooks(query)
  print("\n=== Search: " .. query .. " ===")
  for i, b in ipairs(books) do
    if string.find(string.lower(b.title), string.lower(query)) or
       string.find(string.lower(b.author), string.lower(query)) then
      print(string.format("%d. %s by %s", i, b.title, b.author))
    end
  end
end

local function deleteBook(index)
  if index >= 1 and index <= #books then
    table.remove(books, index)
    print("Deleted")
  else
    print("Invalid index")
  end
end

-- Demo
addBook("Lua Guide", "Saeed", 2024, 300)
addBook("Programming", "Ali", 2023, 250)
addBook("Algorithms", "Reza", 2022, 400)

listBooks()
searchBooks("lua")
deleteBook(2)
listBooks()
