-- api.lua — REST API endpoints
local API = {}
API.__index = API

function API.new()
  return setmetatable({
    users = {},
    posts = {},
    nextUserId = 1,
    nextPostId = 1,
    tokens = {},
  }, API)
end

-- === Auth ===
function API:authenticate(req, res)
  local auth = req.headers and req.headers.Authorization
  if not auth then
    res.status = 401
    res.statusText = "Unauthorized"
    res.body = '{"error":"missing token"}'
    return true  -- handled
  end
  
  local token = auth:match("Bearer (.+)")
  if not token or not self.tokens[token] then
    res.status = 401
    res.statusText = "Unauthorized"
    res.body = '{"error":"invalid token"}'
    return true
  end
  
  req.user = self.tokens[token]
  return false  -- continue
end

function API:login(req, res)
  local body = req.body
  if not body or not body.username or not body.password then
    res.status = 400
    res.statusText = "Bad Request"
    res.body = '{"error":"username and password required"}'
    return
  end
  
  -- simple auth — در real از database استفاده کنید
  if body.username == "admin" and body.password == "admin123" then
    local token = "token_" .. math.random(100000, 999999)
    self.tokens[token] = {username="admin", role="admin"}
    res:json({token=token, user={username="admin", role="admin"}})
  else
    res.status = 401
    res.statusText = "Unauthorized"
    res.body = '{"error":"invalid credentials"}'
  end
end

-- === Users ===
function API:listUsers(req, res)
  res:json(self.users)
end

function API:getUser(req, res)
  local id = tonumber(req.params.id)
  local user = self.users[id]
  if user then
    res:json(user)
  else
    res.status = 404
    res.statusText = "Not Found"
    res.body = '{"error":"user not found"}'
  end
end

function API:createUser(req, res)
  local body = req.body
  if not body or not body.name or not body.email then
    res.status = 400
    res.statusText = "Bad Request"
    res.body = '{"error":"name and email required"}'
    return
  end
  
  local user = {
    id = self.nextUserId,
    name = body.name,
    email = body.email,
    created = os.time(),
  }
  self.users[user.id] = user
  self.nextUserId = self.nextUserId + 1
  res.status = 201
  res.statusText = "Created"
  res:json(user)
end

function API:updateUser(req, res)
  local id = tonumber(req.params.id)
  local user = self.users[id]
  if not user then
    res.status = 404
    res.statusText = "Not Found"
    res.body = '{"error":"user not found"}'
    return
  end
  
  local body = req.body or {}
  if body.name then user.name = body.name end
  if body.email then user.email = body.email end
  res:json(user)
end

function API:deleteUser(req, res)
  local id = tonumber(req.params.id)
  if self.users[id] then
    self.users[id] = nil
    res.status = 204
    res.statusText = "No Content"
  else
    res.status = 404
    res.statusText = "Not Found"
    res.body = '{"error":"user not found"}'
  end
end

-- === Posts ===
function API:listPosts(req, res)
  res:json(self.posts)
end

function API:getPost(req, res)
  local id = tonumber(req.params.id)
  local post = self.posts[id]
  if post then
    res:json(post)
  else
    res.status = 404
    res.statusText = "Not Found"
    res.body = '{"error":"post not found"}'
  end
end

function API:createPost(req, res)
  local body = req.body
  if not body or not body.title or not body.body then
    res.status = 400
    res.statusText = "Bad Request"
    res.body = '{"error":"title and body required"}'
    return
  end
  
  local post = {
    id = self.nextPostId,
    title = body.title,
    body = body.body,
    author_id = body.author_id,
    created = os.time(),
  }
  self.posts[post.id] = post
  self.nextPostId = self.nextPostId + 1
  res.status = 201
  res.statusText = "Created"
  res:json(post)
end

-- === Response helper ===
function API:json(data)
  -- این تابع در handler call می‌شود
end

-- res:json helper (add to response object)
function API.setupResponse(res)
  res.json = function(self, data)
    self.body = self:encodeJSON(data)
    self.headers["Content-Type"] = "application/json"
  end
  res.encodeJSON = function(self, t)
    return encodeJSON(t)
  end
end

-- simple JSON encoder
function encodeJSON(t)
  if type(t) ~= "table" then return tostring(t) end
  
  local isArray = true
  for k in pairs(t) do
    if type(k) ~= "number" then isArray = false break end
  end
  
  if isArray then
    local parts = {}
    for _, v in ipairs(t) do table.insert(parts, encodeJSON(v)) end
    return "[" .. table.concat(parts, ",") .. "]"
  else
    local parts = {}
    for k, v in pairs(t) do
      local val
      if type(v) == "string" then val = '"' .. v:gsub('"', '\\"') .. '"'
      elseif type(v) == "boolean" then val = tostring(v)
      elseif type(v) == "number" then val = tostring(v)
      elseif type(v) == "table" then val = encodeJSON(v)
      else val = "null" end
      table.insert(parts, '"' .. k .. '":' .. val)
    end
    return "{" .. table.concat(parts, ",") .. "}"
  end
end

return API
