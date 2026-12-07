-- runner.lua — integration tests برای blog
package.path = ".;./?.lua;" .. package.path
local Blog = require("blog")

local pass, fail = 0, 0
local function test(name, fn)
  local blog = Blog.new()
  local ok, err = pcall(function() fn(blog) end)
  if ok then pass = pass + 1; print("PASS: " .. name)
  else fail = fail + 1; print("FAIL: " .. name .. " — " .. tostring(err)) end
end
local function eq(a, b) if a ~= b then error("expected "..tostring(b).." got "..tostring(a)) end end

test("create user", function(b)
  local u = b:createUser("Ali", "a@t.com")
  eq(u.name, "Ali")
  eq(b:getUser(u.id).email, "a@t.com")
end)

test("create post", function(b)
  local u = b:createUser("Ali", "a@t.com")
  local p = b:createPost(u.id, "Hello", "World")
  eq(p.title, "Hello")
  eq(p.author_id, u.id)
end)

test("add comment", function(b)
  local u = b:createUser("Ali", "a@t.com")
  local p = b:createPost(u.id, "Post", "Body")
  b:addComment(p.id, u.id, "Nice!")
  eq(#b:getPost(p.id).comments, 1)
  eq(b:getPost(p.id).comments[1].text, "Nice!")
end)

test("posts by author", function(b)
  local u1 = b:createUser("A", "a@t.com")
  local u2 = b:createUser("B", "b@t.com")
  b:createPost(u1.id, "P1", "")
  b:createPost(u2.id, "P2", "")
  b:createPost(u1.id, "P3", "")
  eq(#b:postsByAuthor(u1.id), 2)
  eq(#b:postsByAuthor(u2.id), 1)
end)

test("all posts", function(b)
  local u = b:createUser("A", "a@t.com")
  b:createPost(u.id, "P1", "")
  b:createPost(u.id, "P2", "")
  eq(#b:allPosts(), 2)
end)

test("user-post-comment chain", function(b)
  local u = b:createUser("Writer", "w@t.com")
  local p = b:createPost(u.id, "Article", "Content")
  local c = b:addComment(p.id, u.id, "Comment")
  eq(b:getPost(p.id).comments[1].text, c.text)
  eq(b:getUser(u.id).name, "Writer")
end)

print(string.format("\n%d passed, %d failed", pass, fail))
