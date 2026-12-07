-- جلسه ۱۰۱ — REST API
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local Router = require("router")
local API = require("api")

print("=== REST API Demo ===")

-- ساخت router
local router = Router.new()
local api = API.new()

-- routes (bound to api instance)
local function bind(fn) return function(req, res) return api[fn](api, req, res) end end

router:get("/api/users", bind("listUsers"))
router:get("/api/users/:id", bind("getUser"))
router:post("/api/users", bind("createUser"))
router:put("/api/users/:id", bind("updateUser"))
router:delete("/api/users/:id", bind("deleteUser"))

router:get("/api/posts", bind("listPosts"))
router:get("/api/posts/:id", bind("getPost"))
router:post("/api/posts", bind("createPost"))

router:get("/api/health", function(req, res)
  res:json({status="ok", timestamp=os.time()})
end)

-- شبیه‌سازی requests
local requests = {
  {method="GET", path="/api/health"},
  {method="GET", path="/api/users"},
  {method="POST", path="/api/users", body={name="New User", email="new@test.com"}},
  {method="GET", path="/api/users/1"},
  {method="PUT", path="/api/users/1", body={name="Updated Name"}},
  {method="GET", path="/api/users"},
  {method="POST", path="/api/posts", body={title="Hello", body="World", author_id=1}},
  {method="GET", path="/api/posts"},
  {method="DELETE", path="/api/users/2"},
  {method="GET", path="/api/users"},
  {method="GET", path="/api/nonexistent"},
}

for _, req in ipairs(requests) do
  print("\n" .. req.method .. " " .. req.path)
  if req.body then
    print("  body: " .. api:encodeJSON(req.body))
  end
  
  local response = router:handle(req)
  print("  → " .. response.status .. " " .. response.statusText)
  if response.body then
    print("  " .. response.body:sub(1, 100))
  end
end

print("\nSESSION101-OK")
