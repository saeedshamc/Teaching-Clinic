-- پروژهٔ جلسه ۱۰۱ — Complete REST API Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Router = require("router")
local API = require("api")

print("=== Complete REST API ===")

local router = Router.new()
local api = API.new()

-- auth middleware
router:use(function(req)
  -- skip auth for login and health
  if req.path == "/api/login" or req.path == "/api/health" then
    return false
  end
  return api:authenticate(req, res)
end)

-- routes (bound)
local function bind(fn) return function(req, res) return api[fn](api, req, res) end end

router:post("/api/login", bind("login"))
router:get("/api/users", bind("listUsers"))
router:get("/api/users/:id", bind("getUser"))
router:post("/api/users", bind("createUser"))
router:put("/api/users/:id", bind("updateUser"))
router:delete("/api/users/:id", bind("deleteUser"))
router:get("/api/posts", bind("listPosts"))
router:post("/api/posts", bind("createPost"))
router:get("/api/health", function(req, res)
  res:json({status="ok", version="1.0.0"})
end)

-- seed data
api.users[1] = {id=1, name="Admin", email="admin@test.com"}
api.nextUserId = 2
api.posts[1] = {id=1, title="Welcome", body="Hello World", author_id=1}
api.nextPostId = 2

-- requests
local requests = {
  {method="GET", path="/api/health"},
  {method="POST", path="/api/login", body={username="admin", password="admin123"}},
  {method="GET", path="/api/users", headers={Authorization="Bearer token"}},
  {method="POST", path="/api/users", body={name="User1", email="u1@test.com"}},
  {method="GET", path="/api/users"},
  {method="POST", path="/api/posts", body={title="Post1", body="Content", author_id=1}},
  {method="GET", path="/api/posts"},
}

for _, req in ipairs(requests) do
  print("\n" .. req.method .. " " .. req.path)
  local response = router:handle(req)
  print("  → " .. response.status .. " " .. response.statusText)
  if response.body then print("  " .. response.body:sub(1, 80)) end
end

print("\nDONE")
