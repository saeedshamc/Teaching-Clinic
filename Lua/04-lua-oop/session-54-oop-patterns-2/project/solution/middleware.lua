-- پروژهٔ جلسه ۵۴ — Middleware Pipeline
local Pipeline = {}
Pipeline.__index = Pipeline
function Pipeline.new(handler)
  return setmetatable({handler=handler, middlewares={}}, Pipeline)
end
function Pipeline:use(middleware)
  table.insert(self.middlewares, middleware)
  return self
end
function Pipeline:process(request)
  local chain = self.handler
  for i = #self.middlewares, 1, -1 do
    local mw = self.middlewares[i]
    local next_fn = chain
    chain = function(req)
      return mw(req, next_fn)
    end
  end
  return chain(request)
end

-- middlewareها
local function logging(req, next)
  print("[log] request:", req.method, req.path)
  local res = next(req)
  print("[log] response:", res.status)
  return res
end

local function auth(req, next)
  if req.headers and req.headers.auth then
    print("[auth] authenticated")
    return next(req)
  else
    return {status = 401, body = "unauthorized"}
  end
end

local function cors(req, next)
  req.headers = req.headers or {}
  req.headers["Access-Control-Allow-Origin"] = "*"
  return next(req)
end

-- handler
local function handler(req)
  return {status = 200, body = "hello " .. req.path}
end

-- تست
local app = Pipeline.new(handler)
app:use(cors)
app:use(auth)
app:use(logging)

print("=== with auth ===")
local res1 = app:process({
  method = "GET", path = "/api/users",
  headers = {auth = "token123"}
})
print("status:", res1.status, "body:", res1.body)

print("\n=== without auth ===")
local res2 = app:process({
  method = "GET", path = "/api/users",
})
print("status:", res2.status, "body:", res2.body)
print("DONE")
