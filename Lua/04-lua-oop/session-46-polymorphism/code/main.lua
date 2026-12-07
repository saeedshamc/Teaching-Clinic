-- جلسه ۴۶ — Polymorphism

print("=== duck typing ===")
local function makeSound(animal)
  return animal:speak()
end

local Dog = {}
Dog.__index = Dog
function Dog.new(name) return setmetatable({name=name}, Dog) end
function Dog:speak() return self.name .. " says Woof!" end

local Cat = {}
Cat.__index = Cat
function Cat.new(name) return setmetatable({name=name}, Cat) end
function Cat:speak() return self.name .. " says Meow!" end

local Robot = {}
Robot.__index = Robot
function Robot.new(id) return setmetatable({id=id}, Robot) end
function Robot:speak() return "Robot " .. self.id .. " beeps!" end

for _, a in ipairs({Dog.new("Rex"), Cat.new("Tom"), Robot.new(42)}) do
  print(makeSound(a))
end

print("\n=== interface-like ===")
local function draw(shape)
  print("drawing", shape:name(), "area:", shape:area())
end

local Circle = {}
Circle.__index = Circle
function Circle.new(r) return setmetatable({r=r}, Circle) end
function Circle:name() return "circle" end
function Circle:area() return math.pi * self.r^2 end

local Square = {}
Square.__index = Square
function Square.new(s) return setmetatable({s=s}, Square) end
function Square:name() return "square" end
function Square:area() return self.s^2 end

local Triangle = {}
Triangle.__index = Triangle
function Triangle.new(b, h) return setmetatable({b=b, h=h}, Triangle) end
function Triangle:name() return "triangle" end
function Triangle:area() return self.b * self.h / 2 end

for _, s in ipairs({Circle.new(5), Square.new(4), Triangle.new(6, 8)}) do
  draw(s)
end

print("\n=== polymorphic collection ===")
local Playlist = {}
Playlist.__index = Playlist
function Playlist.new() return setmetatable({_songs={}}, Playlist) end
function Playlist:add(song) table.insert(self._songs, song) end
function Playlist:play()
  for _, song in ipairs(self._songs) do
    print(song:play())
  end
end

local Song = {}
Song.__index = Song
function Song.new(title, artist) return setmetatable({title=title, artist=artist}, Song) end
function Song:play() return "Playing: " .. self.title .. " by " .. self.artist end
function Song:duration() return 180 end

local Podcast = {}
Podcast.__index = Podcast
function Podcast.new(title, host) return setmetatable({title=title, host=host}, Podcast) end
function Podcast:play() return "Podcast: " .. self.title .. " hosted by " .. self.host end
function Podcast:duration() return 3600 end

local pl = Playlist.new()
pl:add(Song.new("Song1", "Artist1"))
pl:add(Podcast.new("Tech Talk", "Host1"))
pl:add(Song.new("Song2", "Artist2"))
pl:play()

print("\n=== method missing ===")
local function safeCall(obj, method, ...)
  if obj[method] then
    return obj[method](obj, ...)
  else
    return "method not found: " .. method
  end
end
local obj = {x = 1}
print(safeCall(obj, "foo"))
print(safeCall(Dog.new("Rex"), "speak"))

print("\nSESSION46-OK")
