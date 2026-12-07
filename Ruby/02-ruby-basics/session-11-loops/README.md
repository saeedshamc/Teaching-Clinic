# جلسه ۱۱ — Loops

## اهداف یادگیری
- while/until loops
- times/upto/downto/step
- each iteration
- loop control (break, next, redo, retry)
- Infinite loops
- Performance tips

## while/until

```ruby
# while
count = 0
while count < 5
  puts count
  count += 1
end

# until
count = 0
until count >= 5
  puts count
  count += 1
end

# modifier
puts "Hello" while false  # never executes
x = 0
x += 1 while x < 3
```

## times/upto/downto/step

```ruby
# times — fixed number of iterations
5.times { |i| puts i }  # 0, 1, 2, 3, 4

# upto — from self to n
1.upto(5) { |i| puts i }  # 1, 2, 3, 4, 5

# downto — from self to n
5.downto(1) { |i| puts i }  # 5, 4, 3, 2, 1

# step — with step size
1.step(10, 2) { |i| puts i }  # 1, 3, 5, 7, 9
0.step(10, 3) { |i| puts i }  # 0, 3, 6, 9

# range each
(1..5).each { |i| puts i }
```

## each Iteration

```ruby
# array
[1, 2, 3].each { |x| puts x }
[1, 2, 3].each_with_index { |x, i| puts "#{i}: #{x}" }

# hash
{ a: 1, b: 2 }.each { |k, v| puts "#{k}: #{v}" }
{ a: 1, b: 2 }.each_key { |k| puts k }
{ a: 1, b: 2 }.each_value { |v| puts v }

# string
"hello".each_char { |c| puts c }
"hello".each_line { |line| puts line }

# custom object
class Counter
  include Enumerable
  def each
    yield 1
    yield 2
    yield 3
  end
end
Counter.new.each { |x| puts x }
```

## Loop Control

```ruby
# break — exit loop
(1..10).each do |i|
  break if i > 5
  puts i
end
# => 1, 2, 3, 4, 5

# next — skip to next iteration
(1..5).each do |i|
  next if i.even?
  puts i
end
# => 1, 3, 5

# redo — restart current iteration
count = 0
(1..3).each do |i|
  count += 1
  redo if count < 3 && i == 1
  puts "#{i}: #{count}"
end

# retry — restart loop (rarely used)
# attempts = 0
# begin
#   attempts += 1
#   raise "fail" if attempts < 3
# rescue
#   retry
# end
```

## Infinite Loops

```ruby
# loop do
loop do
  puts "Hello"
  break if rand > 0.9  # eventually breaks
end

# while true
while true
  puts "Hello"
  break if rand > 0.9
end

# until false
until false
  puts "Hello"
  break if rand > 0.9
end
```

## Loop with Accumulator

```ruby
# sum
sum = 0
(1..10).each { |i| sum += i }
puts sum  # => 55

# or use inject/reduce
sum = (1..10).inject(:+)
puts sum  # => 55

# product
product = (1..5).inject(:*)
puts product  # => 120
```

## Performance Tips

```ruby
# prefer each over for (Ruby has no for loop)
# each is more idiomatic

# avoid creating arrays in loops
# bad
result = []
1000.times { |i| result << i * 2 }

# good (lazy)
result = (0...1000).lazy.map { |i| i * 2 }.force

# or use each_with_object
result = (0...1000).each_with_object([]) do |i, acc|
  acc << i * 2
end
```

## کد این جلسه

`code/main.rb` — دمو loops.
