-- api_wrapper.lua — API Wrapper
local Client = require("http_client")

local API = {}
API.__index = API

function API.new(baseURL, httpLayer)
  local self = setmetatable({
    client = Client.new(baseURL, httpLayer),
    token = nil,
  }, API)
  return self
end

function API:authenticate(username, password)
  local ok, resp = self.client:post("/auth/login", {
    username = username,
    password = password
  })
  if ok then
    -- extract token from response
    local token = resp:match('"token":"([^"]+)"')
    if token then
      self.token = token
      self.client:setHeader("Authorization", "Bearer " .. token)
      return true
    end
  end
  return false
end

function API:listUsers(page)
  page = page or 1
  return self.client:get("/users?page=" .. page)
end

function API:getUser(id)
  return self.client:get("/users/" .. id)
end

function API:createUser(data)
  return self.client:post("/users", data)
end

function API:updateUser(id, data)
  return self.client:put("/users/" .. id, data)
end

function API:deleteUser(id)
  return self.client:delete("/users/" .. id)
end

function API:createPost(data)
  return self.client:post("/posts", data)
end

function API:listPosts()
  return self.client:get("/posts")
end

return API
