-- router.lua — Mini HTTP Router
local Router = {}
Router.__index = Router

function Router.new()
  return setmetatable({
    routes = {},
    middleware = {},
  }, Router)
end

function Router:use(middleware)
  table.insert(self.middleware, middleware)
end

local function addRoute(self, method, path, handler)
  table.insert(self.routes, {
    method = method:upper(),
    path = path,
    handler = handler,
    pattern = path:gsub(":(%w+)", "(%%w+)"),
  })
end

function Router:get(path, handler) addRoute(self, "GET", path, handler) end
function Router:post(path, handler) addRoute(self, "POST", path, handler) end
function Router:put(path, handler) addRoute(self, "PUT", path, handler) end
function Router:delete(path, handler) addRoute(self, "DELETE", path, handler) end
function Router:patch(path, handler) addRoute(self, "PATCH", path, handler) end

function Router:handle(req)
  req.params = {}
  
  -- run middleware
  for _, mw in ipairs(self.middleware) do
    local result = mw(req)
    if result then return result end
  end
  
  -- find route
  for _, route in ipairs(self.routes) do
    if route.method == req.method then
      -- match path
      local pattern = "^" .. route.pattern .. "$"
      local matches = {req.path:match(pattern)}
      
      if #matches > 0 or req.path:match(pattern) then
        -- extract params
        local paramNames = {}
        for name in route.path:gmatch(":(%w+)") do
          table.insert(paramNames, name)
        end
        
        local captures = {req.path:match(pattern)}
        for i, name in ipairs(paramNames) do
          req.params[name] = captures[i]
        end
        
        -- call handler
        local res = {status=200, statusText="OK", headers={}}
        res.json = function(self, data)
          self.body = encodeJSON(data)
          self.headers["Content-Type"] = "application/json"
        end
        local ok, err = pcall(route.handler, req, res)
        if not ok then
          res.status = 500
          res.statusText = "Internal Server Error"
          res.body = api_error(err)
        end
        return res
      end
    end
  end
  
  return {
    status = 404,
    statusText = "Not Found",
    body = '{"error":"not found"}',
    headers = {["Content-Type"]="application/json"}
  }
end

function api_error(err)
  return '{"error":"' .. tostring(err):gsub('"', '\\"') .. '"}'
end

return Router
