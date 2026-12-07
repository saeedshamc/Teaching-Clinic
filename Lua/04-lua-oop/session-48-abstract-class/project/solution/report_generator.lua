local Report = {}
Report.__index = Report
function Report.new() error("abstract") end
function Report:title() error("must implement") end
function Report:headers() error("must implement") end
function Report:rows() error("must implement") end
function Report:generate()
  local out = {}
  table.insert(out, self:title())
  table.insert(out, self:headers())
  for _, row in ipairs(self:rows()) do
    table.insert(out, row)
  end
  return table.concat(out, "\n")
end

local CSVReport = setmetatable({}, {__index = Report})
CSVReport.__index = CSVReport
function CSVReport.new(data) return setmetatable({data=data}, CSVReport) end
function CSVReport:title() return "CSV Report" end
function CSVReport:headers() return table.concat(self.data[1], ",") end
function CSVReport:rows()
  local rows = {}
  for i = 2, #self.data do
    table.insert(rows, table.concat(self.data[i], ","))
  end
  return rows
end

local HTMLReport = setmetatable({}, {__index = Report})
HTMLReport.__index = HTMLReport
function HTMLReport.new(data) return setmetatable({data=data}, HTMLReport) end
function HTMLReport:title() return "<h1>HTML Report</h1>" end
function HTMLReport:headers()
  local h = "<tr>"
  for _, c in ipairs(self.data[1]) do h = h .. "<th>" .. c .. "</th>" end
  return h .. "</tr>"
end
function HTMLReport:rows()
  local rows = {}
  for i = 2, #self.data do
    local r = "<tr>"
    for _, c in ipairs(self.data[i]) do r = r .. "<td>" .. c .. "</td>" end
    table.insert(rows, r .. "</tr>")
  end
  return rows
end

local data = {
  {"name", "age", "city"},
  {"Ali", "30", "Tehran"},
  {"Sara", "25", "Isfahan"},
}

print("=== CSV ===")
print(CSVReport.new(data):generate())
print("\n=== HTML ===")
print(HTMLReport.new(data):generate())
print("DONE")
