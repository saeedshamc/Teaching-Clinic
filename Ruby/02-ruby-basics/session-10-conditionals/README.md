# جلسه ۱۰ — Conditionals

## اهداف یادگیری
- if/elsif/else
- unless
- case/when
- Ternary operator
- Modifier conditionals
- Truthiness در Ruby

## if/elsif/else

```ruby
age = 25

if age >= 18
  puts "Adult"
elsif age >= 13
  puts "Teenager"
else
  puts "Child"
end
```

## unless

```ruby
# unless = if !condition
unless user.admin?
  puts "Not admin"
end

# unless با else
unless file.exist?
  puts "File not found"
else
  puts "File exists"
end
```

## case/when

```ruby
def grade(score)
  case score
  when 90..100 then "A"
  when 80...90 then "B"
  when 70...80 then "C"
  when 60...70 then "D"
  else "F"
  end
end

# case با multiple values
case day
when "Saturday", "Sunday" then "Weekend"
when "Monday".."Friday" then "Weekday"
end

# case با === operator
case obj
when String then "String"
when Integer then "Integer"
when Array then "Array"
else "Other"
end
```

## Ternary Operator

```ruby
# condition ? true_value : false_value
age = 25
status = age >= 18 ? "Adult" : "Minor"

# nested ternary (avoid if possible)
score = 85
grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "C" : "F"
```

## Modifier Conditionals

```ruby
# statement if condition
puts "Adult" if age >= 18
puts "Error" unless success
return nil if items.empty?
raise "Invalid" if input.nil?

# statement while/until (loops)
x = 0
x += 1 while x < 10
x -= 1 until x == 0
```

## Truthiness در Ruby

```ruby
# فقط nil و false falsy هستند!
# همه چیز دیگر truthy است

if nil then puts "nil" end      # not executed
if false then puts "false" end  # not executed
if 0 then puts "0" end          # executed! (0 is truthy)
if "" then puts "empty" end     # executed! (empty string is truthy)
if [] then puts "empty array" end # executed!
if {} then puts "empty hash" end  # executed!

# مقایسه با Lua/Python که 0 و "" falsy هستند
```

## Logical Operators

```ruby
# && (and), || (or), ! (not)

age = 25
has_id = true

if age >= 18 && has_id
  puts "Can enter"
end

# || با assignment
name = user_input || "Anonymous"
config = options || {}

# && با assignment (safe navigation)
user_name = user&.profile&.name
```

## Safe Navigation Operator

```ruby
# &. فقط اگر object nil نباشد متد را صدا می‌زند
user = nil
user&.name        # => nil (no error)
user&.name&.upcase # => nil

user = { name: "Alice" }
user[:name]&.upcase  # => "ALICE"
```

## Conditionals با Blocks

```ruby
# هر object می‌تواند شرط باشد
items = [1, 2, 3]

if items.any?
  puts "Has items"
end

# custom condition
class User
  def adult?
    age >= 18
  end
end

user = User.new
if user.adult?
  puts "Adult"
end
```

## کد این جلسه

`code/main.rb` — دمو conditionals.
