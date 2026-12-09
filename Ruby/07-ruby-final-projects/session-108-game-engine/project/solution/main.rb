# پاسخ پروژه جلسه ۱۰۸ — Game Engine
puts "=== Game Engine Project ==="

# Component
class Component; end

class Position < Component
  attr_accessor :x, :y
  def initialize(x = 0, y = 0); @x, @y = x, y; end
end

class Velocity < Component
  attr_accessor :vx, :vy
  def initialize(vx = 0, vy = 0); @vx, @vy = vx, vy; end
end

class Health < Component
  attr_accessor :current, :max
  def initialize(max = 100); @current = @max = max; end
end

class Sprite < Component
  attr_accessor :texture, :width, :height
  def initialize(texture = "default", width = 32, height = 32)
    @texture, @width, @height = texture, width, height
  end
end

# Entity
class Entity
  attr_reader :id, :components

  def initialize(id)
    @id = id
    @components = {}
  end

  def add_component(component)
    @components[component.class.name] = component
    self
  end

  def get_component(name)
    @components[name]
  end

  def has_component?(name)
    @components.key?(name)
  end
end

# World
class World
  attr_reader :entities, :systems

  def initialize
    @entities = {}
    @next_id = 1
    @systems = []
  end

  def create_entity
    entity = Entity.new(@next_id)
    @entities[@next_id] = entity
    @next_id += 1
    entity
  end

  def destroy_entity(id)
    @entities.delete(id)
  end

  def add_system(system)
    @systems << system
    self
  end

  def update(dt)
    @systems.each { |s| s.update(self, dt) }
  end

  def entities_with(*names)
    @entities.values.select do |e|
      names.all? { |n| e.has_component?(n) }
    end
  end
end

# System
class System
  def update(world, dt)
    raise NotImplementedError
  end
end

class MovementSystem < System
  def update(world, dt)
    world.entities_with("Position", "Velocity").each do |entity|
      pos = entity.get_component("Position")
      vel = entity.get_component("Velocity")
      pos.x += vel.vx * dt
      pos.y += vel.vy * dt
    end
  end
end

class HealthSystem < System
  REGEN = 5.0
  def update(world, dt)
    world.entities_with("Health").each do |entity|
      h = entity.get_component("Health")
      next if h.current <= 0
      h.current = [h.current + REGEN * dt, h.max].min
    end
  end
end

class CollisionSystem < System
  def update(world, dt)
    entities = world.entities_with("Position", "Sprite")
    entities.combination(2) do |a, b|
      pa = a.get_component("Position")
      pb = b.get_component("Position")
      sa = a.get_component("Sprite")
      sb = b.get_component("Sprite")

      if pa.x < pb.x + sb.width && pa.x + sa.width > pb.x &&
         pa.y < pb.y + sb.height && pa.y + sa.height > pb.y
        if a.has_component?("Health") && a.get_component("Health").current > 0
          a.get_component("Health").current = [a.get_component("Health").current - 10, 0].max
        end
        if b.has_component?("Health") && b.get_component("Health").current > 0
          b.get_component("Health").current = [b.get_component("Health").current - 10, 0].max
        end
      end
    end
  end
end

# Scene
class Scene
  attr_reader :name, :world

  def initialize(name)
    @name = name
    @world = World.new
  end

  def setup; end
  def update(dt); @world.update(dt); end
  def destroy; end
end

# Game
class Game
  attr_reader :current_scene, :scenes, :running

  FIXED_DT = 1.0 / 60.0
  MAX_FRAME = 0.25

  def initialize
    @scenes = {}
    @current_scene = nil
    @running = false
    @accumulator = 0.0
    @last_time = Time.now
  end

  def add_scene(name, scene)
    @scenes[name] = scene
    scene
  end

  def change_scene(name)
    @current_scene&.destroy
    @current_scene = @scenes[name]
    @current_scene&.setup
  end

  def start
    @running = true
    @last_time = Time.now
  end

  def stop
    @running = false
  end

  def update
    now = Time.now
    frame_time = [now - @last_time, MAX_FRAME].min
    @last_time = now
    @accumulator += frame_time

    while @accumulator >= FIXED_DT
      @current_scene&.update(FIXED_DT)
      @accumulator -= FIXED_DT
    end
  end

  def run(frames = 60)
    start
    frames.times do
      update
      sleep(FIXED_DT) if frames > 1
    end
    stop
  end
end

# Demo scene
class GameScene < Scene
  def setup
    player = @world.create_entity
    player.add_component(Position.new(100, 100))
    player.add_component(Velocity.new(50, 30))
    player.add_component(Health.new(100))
    player.add_component(Sprite.new("player", 32, 32))

    enemy = @world.create_entity
    enemy.add_component(Position.new(120, 120))
    enemy.add_component(Velocity.new(-20, -10))
    enemy.add_component(Health.new(50))
    enemy.add_component(Sprite.new("enemy", 32, 32))

    @world.add_system(MovementSystem.new)
    @world.add_system(HealthSystem.new)
    @world.add_system(CollisionSystem.new)
  end
end

# Demo
game = Game.new
scene = GameScene.new("game")
game.add_scene("game", scene)
game.change_scene("game")
game.run(120)

puts "=== Game Engine Project ==="
scene.world.entities.each do |id, e|
  pos = e.get_component("Position")
  health = e.get_component("Health")
  sprite = e.get_component("Sprite")
  puts "Entity #{id} (#{sprite&.texture}): pos=(#{pos.x.round}, #{pos.y.round}), health=#{health&.current&.round}"
end

puts "\nPROJECT-COMPLETE"
