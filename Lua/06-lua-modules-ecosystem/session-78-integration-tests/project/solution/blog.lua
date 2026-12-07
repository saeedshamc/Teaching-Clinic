-- blog.lua — Blog System
local Blog = {}
Blog.__index = Blog

function Blog.new()
  return setmetatable({
    db = {},
    tables = {users={}, posts={}, comments={}}
  }, Blog)
end

function Blog:setup()
  -- ساخت جدول‌ها
end

function Blog:createUser(name, email)
  local user = {id=#self.tables.users+1, name=name, email=email}
  table.insert(self.tables.users, user)
  return user
end

function Blog:createPost(authorId, title, body)
  local post = {
    id=#self.tables.posts+1,
    author_id=authorId,
    title=title,
    body=body,
    created=os.time(),
    comments={}
  }
  table.insert(self.tables.posts, post)
  return post
end

function Blog:addComment(postId, authorId, text)
  local comment = {id=#self.tables.comments+1, post_id=postId, author_id=authorId, text=text}
  table.insert(self.tables.comments, comment)
  for _, p in ipairs(self.tables.posts) do
    if p.id == postId then table.insert(p.comments, comment) end
  end
  return comment
end

function Blog:getPost(id)
  for _, p in ipairs(self.tables.posts) do
    if p.id == id then return p end
  end
end

function Blog:getUser(id)
  for _, u in ipairs(self.tables.users) do
    if u.id == id then return u end
  end
end

function Blog:postsByAuthor(authorId)
  local result = {}
  for _, p in ipairs(self.tables.posts) do
    if p.author_id == authorId then table.insert(result, p) end
  end
  return result
end

function Blog:allPosts()
  return self.tables.posts
end

return Blog
