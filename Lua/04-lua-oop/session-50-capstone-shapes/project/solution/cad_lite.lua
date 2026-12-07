-- پروژهٔ جلسه ۵۰ — CAD-lite
local Shape = {}
Shape.__index = Shape
function Shape.new() error("abstract") end
function Shape:area() error("must implement") end
function Shape:bounds() error("must implement") end
function Shape:move(dx, dy) error("must implement") end
function Shape:scale(f) error("must implement") end

local Circle = setmetatable({}, {__index = Shape})
Circle.__index = Circle
function Circle.new(cx, cy, r) return setmetatable({cx=cx, cy=cy, r=r}, Circle) end
function Circle:area() return math.pi * self.r^2 end
function Circle:bounds() return self.cx-self.r, self.cy-self.r, self.cx+self.r, self.cy+self.r end
function Circle:move(dx, dy) self.cx = self.cx + dx; self.cy = self.cy + dy end
function Circle:scale(f) self.r = self.r * f end

local Rect = setmetatable({}, {__index = Shape})
Rect.__index = Rect
function Rect.new(x, y, w, h) return setmetatable({x=x,y=y,w=w,h=h}, Rect) end
function Rect:area() return self.w * self.h end
function Rect:bounds() return self.x, self.y, self.x+self.w, self.y+self.h end
function Rect:move(dx, dy) self.x = self.x + dx; self.y = self.y + dy end
function Rect:scale(f) self.w = self.w * f; self.h = self.h * f end

local function render(shapes, w, h)
  local grid = {}
  for y = 1, h do
    grid[y] = {}
    for x = 1, w do grid[y][x] = " " end
  end
  for _, s in ipairs(shapes) do
    local x1, y1, x2, y2 = s:bounds()
    for y = math.max(1, math.floor(y1)), math.min(h, math.floor(y2)) do
      for x = math.max(1, math.floor(x1)), math.min(w, math.floor(x2)) do
        grid[y][x] = "#"
      end
    end
  end
  for y = 1, h do
    print(table.concat(grid[y]))
  end
end

local shapes = {
  Circle.new(5, 5, 3),
  Rect.new(2, 2, 4, 4),
}
print("=== before move ===")
render(shapes, 10, 10)
shapes[1]:move(2, 0)
print("=== after move ===")
render(shapes, 12, 10)
print("DONE")
