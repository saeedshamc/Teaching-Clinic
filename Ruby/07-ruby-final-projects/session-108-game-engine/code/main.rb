# جلسه ۱۰۸ — کد دمو: Game Engine Core
puts "=== Game Engine Core (ECS) ==="

# Component — فقط داده
class Component
end

class Position < Component
  attr_accessor :x, :y
  def initialize(x = 0, y = 0)
    @x, @y = x, y
  end
end

class Velocity < Component
  attr_accessor :vx, :vy
  def initialize(vx = 0, vy = 0)
    @vx, @vy = vx, vy
  end
end

class Health < Component
  attr_accessor :current, :max
  def initialize(max = 100)
    @current = @max = max
  end
end

class Sprite < Component
  attr_accessor :texture, :width, :height
  def initialize(texture = "default", width = 32, height = 32)
    @texture, @width, @height = texture, width, height
  end
end

# Entity — فقط ID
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

  def remove_component(name)
    @components.delete(name)
  end
end

# World — نگهدارنده entities و systems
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

  def entities_with(*component_names)
    @entities.values.select do |e|
      component_names.all? { |name| e.has_component?(name) }
    end
  end
end

# System — منطق روی components
class System
  def update(world, dt)
    raise NotImplementedError
  end
end

# Movement System — Velocity + Position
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

# Health System — regenerate health
class HealthSystem < System
  REGEN_RATE = 5.0

  def update(world, dt)
    world.entities_with("Health").each do |entity|
      health = entity.get_component("Health")
      next if health.current <= 0
      health.current = [health.current + REGEN_RATE * dt, health.max].min
    end
  end
end

# Collision System — simple AABB
class CollisionSystem < System
  def update(world, dt)
    entities = world.entities_with("Position", "Sprite")
    entities.combination(2) do |a, b|
      pos_a = a.get_component("Position")
      pos_b = b.get_component("Position")
      sprite_a = a.get_component("Sprite")
      sprite_b = b.get_component("Sprite")

      # AABB check
      if overlap?(pos_a, sprite_a, pos_b, sprite_b)
        # Apply damage (only if alive)
        if a.has_component?("Health") && a.get_component("Health").current > 0
          a.get_component("Health").current = [a.get_component("Health").current - 10, 0].max
        end
        if b.has_component?("Health") && b.get_component("Health").current > 0
          b.get_component("Health").current = [b.get_component("Health").current - 10, 0].max
        end
      end
    end
  end

  private

  def overlap?(pos_a, sprite_a, pos_b, sprite_b)
    ax, ay = pos_a.x, pos_a.y
    bx, by = pos_b.x, pos_b.y
    aw, ah = sprite_a.width, sprite_a.height
    bw, bh = sprite_b.width, sprite_b.height

    ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by
  end
end

# Scene — مجموعه‌ای از entities
class Scene
  attr_reader :name, :world

  def initialize(name)
    @name = name
    @world = World.new
  end

  def setup
    # Override in subclass
  end

  def update(dt)
    @world.update(dt)
  end

  def destroy
    # Cleanup
  end
end

# Game — مدیریت scenes و game loop
class Game
  attr_reader :current_scene, :scenes, :running, :accumulator

  FIXED_DT = 1.0 / 60.0
  MAX_FRAME_TIME = 0.25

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
    puts "Scene changed to: #{name}"
  end

  def start
    @running = true
    @last_time = Time.now
    puts "Game started"
  end

  def stop
    @running = false
    puts "Game stopped"
  end

  def update
    current_time = Time.now
    frame_time = current_time - @last_time
    @last_time = current_time
    frame_time = [frame_time, MAX_FRAME_TIME].min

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

# Demo scenes
class MainScene < Scene
  def setup
    # Player
    player = @world.create_entity
    player.add_component(Position.new(100, 100))
    player.add_component(Velocity.new(50, 30))
    player.add_component(Health.new(100))
    player.add_component(Sprite.new("player", 32, 32))

    # Enemy
    enemy = @world.create_entity
    enemy.add_component(Position.new(120, 120))
    enemy.add_component(Velocity.new(-20, -10))
    enemy.add_component(Health.new(50))
    enemy.add_component(Sprite.new("enemy", 32, 32))

    # Static obstacle (no velocity)
    obstacle = @world.create_entity
    obstacle.add_component(Position.new(200, 200))
    obstacle.add_component(Sprite.new("wall", 64, 64))

    # Add systems
    @world.add_system(MovementSystem.new)
    @world.add_system(HealthSystem.new)
    @world.add_system(CollisionSystem.new)
  end
end

# Demo
puts "\n--- Creating game ---"
game = Game.new

main_scene = MainScene.new("main")
game.add_scene("main", main_scene)
game.change_scene("main")

puts "\n--- Running 120 frames (2 seconds) ---"
game.run(120)

# Show results
puts "\n--- Final state ---"
main_scene.world.entities.each do |id, entity|
  pos = entity.get_component("Position")
  health = entity.get_component("Health")
  sprite = entity.get_component("Sprite")
  puts "Entity #{id} (#{sprite&.texture}): pos=(#{pos.x.round}, #{pos.y.round}), health=#{health&.current&.round}"
end

puts "\nGAME ENGINE OK"
