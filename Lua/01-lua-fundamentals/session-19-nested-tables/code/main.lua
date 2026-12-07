-- جلسه ۱۹ — Nested Tables

print("=== Array of Tables ===")
local users = {
  {name = "Saeed", age = 25},
  {name = "Ali", age = 30},
  {name = "Reza", age = 35},
}
for i, u in ipairs(users) do
  print(i, u.name, u.age)
end

print("\n=== Matrix ===")
local matrix = {
  {1, 2, 3},
  {4, 5, 6},
  {7, 8, 9},
}
for i = 1, 3 do
  for j = 1, 3 do
    io.write(matrix[i][j] .. " ")
  end
  print()
end

print("\n=== Nested Dictionary ===")
local config = {
  server = {host = "localhost", port = 8080, ssl = true},
  database = {host = "db.example.com", name = "mydb"},
}
print("server:", config.server.host, config.server.port)
print("db:", config.database.name)

print("\n=== Mixed Structure ===")
local project = {
  name = "MyProject",
  version = "1.0",
  tags = {"lua", "programming"},
  settings = {debug = true, timeout = 30},
  authors = {
    {name = "Saeed", role = "lead"},
    {name = "Ali", role = "dev"},
  }
}

print("\n=== Traverse ===")
local function traverse(t, indent)
  indent = indent or 0
  local prefix = string.rep("  ", indent)
  for k, v in pairs(t) do
    if type(v) == "table" then
      print(prefix .. k .. ":")
      traverse(v, indent + 1)
    else
      print(prefix .. k .. ": " .. tostring(v))
    end
  end
end
traverse(project)

print("\n=== Deep access ===")
print(project.authors[1].name)
print(project.settings.debug)
print(project.tags[1])
