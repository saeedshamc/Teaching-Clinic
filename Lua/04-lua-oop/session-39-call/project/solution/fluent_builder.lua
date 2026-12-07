local Query = {}
Query.__index = Query

function Query.new()
  return setmetatable({
    _select = "*",
    _from = nil,
    _where = {},
    _order = nil,
  }, Query)
end

function Query:select(cols) self._select = cols; return self end
function Query:from(table) self._from = table; return self end
function Query:where(cond) table.insert(self._where, cond); return self end
function Query:orderBy(col) self._order = col; return self end

function Query:execute()
  print("SELECT " .. self._select .. " FROM " .. self._from)
  if #self._where > 0 then
    print("WHERE " .. table.concat(self._where, " AND "))
  end
  if self._order then print("ORDER BY " .. self._order) end
  return "results"
end

Query.__call = Query.execute

local q = Query.new()
  :select("name, age")
  :from("users")
  :where("age > 18")
  :where("city = 'Tehran'")
  :orderBy("name")

print(q())  -- execute via __call
print("DONE")
