# پروژهٔ جلسه ۳۹ — Vehicle Hierarchy Solution
puts "=== Vehicle Hierarchy ==="

class Vehicle
  attr_reader :make, :model, :year

  def initialize(make, model, year)
    @make = make
    @model = model
    @year = year
    @speed = 0
  end

  def start
    puts "  #{self.class} started"
  end

  def stop
    puts "  #{self.class} stopped"
  end

  def accelerate(amount)
    @speed += amount
    puts "  Speed: #{@speed}"
  end

  def description
    "#{@year} #{@make} #{@model}"
  end
end

class Car < Vehicle
  attr_reader :doors

  def initialize(make, model, year, doors)
    super(make, model, year)
    @doors = doors
  end

  def start
    super
    puts "  Engine started"
  end

  def description
    "#{super} with #{@doors} doors"
  end
end

class Motorcycle < Vehicle
  def start
    super
    puts "  Kick started"
  end

  def wheelie
    puts "  Doing a wheelie!"
  end
end

class Bicycle < Vehicle
  def initialize(make, model, year)
    super(make, model, year)
    @pedaling = false
  end

  def start
    @pedaling = true
    puts "  Pedaling started"
  end

  def accelerate(amount)
    if @pedaling
      super(amount / 2)  # slower
    else
      puts "  Start pedaling first!"
    end
  end
end

# Create vehicles
vehicles = [
  Car.new("Toyota", "Camry", 2023, 4),
  Motorcycle.new("Honda", "CBR", 2022),
  Bicycle.new("Giant", "TCR", 2021)
]

puts "Vehicle fleet:"
vehicles.each do |vehicle|
  puts "\n#{vehicle.description}:"
  vehicle.start
  vehicle.accelerate(50)
  vehicle.stop
end

# Polymorphism
puts "\nPolymorphism test:"
vehicles.each do |vehicle|
  puts "  #{vehicle.class}: #{vehicle.is_a?(Vehicle)}"
end

# Inheritance chain
puts "\nInheritance chain:"
puts "  Car ancestors: #{Car.ancestors.first(3).inspect}"
puts "  Motorcycle ancestors: #{Motorcycle.ancestors.first(3).inspect}"

puts "\nPROJECT-COMPLETE"
