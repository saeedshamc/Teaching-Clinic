# جلسه ۲۸ — Searching Methods: find/detect/any?/all?/none?

## اهداف یادگیری
- find/detect برای جستجو
- find_index برای یافتن index
- any?/all?/none? برای بررسی شرایط
- count با و بدون block
- Practical search patterns
- Performance considerations

## find/detect

```ruby
# find first matching element
[1, 2, 3, 4, 5].find { |x| x > 3 }  # => 4
[1, 2, 3, 4, 5].detect { |x| x > 3 } # => 4 (same)

# find returns nil if not found
[1, 2, 3].find { |x| x > 10 }  # => nil

# find with complex condition
users = [
  {name: "Alice", age: 30, active: true},
  {name: "Bob", age: 25, active: false},
  {name: "Charlie", age: 35, active: true}
]

adult = users.find { |u| u[:age] >= 18 && u[:active] }
# => {name: "Alice", age: 30, active: true}

# find_index — index of first match
[1, 2, 3, 4, 5].find_index { |x| x > 3 }  # => 3
[1, 2, 3, 4, 5].find_index { |x| x > 10 } # => nil

# find_index with symbol proc
["a", "b", "c"].find_index(&:empty?)  # => nil
```

## any?

```ruby
# any? — at least one element matches
[1, 2, 3, 4, 5].any? { |x| x > 3 }  # => true
[1, 2, 3, 4, 5].any? { |x| x > 10 } # => false

# any? without block — checks for truthy values
[1, nil, 3].any?  # => true (1 is truthy)
[nil, false].any? # => false
[1, 2, 3].any?    # => true

# any? with symbol proc
[1, 2, 3, 4, 5].any?(&:even?)  # => true
[1, 3, 5].any?(&:even?)        # => false

# any? with regex
["hello", "world", "ruby"].any? { |s| s =~ /o/ }  # => true
```

## all?

```ruby
# all? — all elements match
[1, 2, 3, 4, 5].all? { |x| x > 0 }  # => true
[1, 2, 3, 4, 5].all? { |x| x > 3 }  # => false

# all? without block — checks all truthy
[1, 2, 3].all?  # => true
[1, nil, 3].all? # => false (nil is falsy)

# all? with symbol proc
[1, 2, 3, 4, 5].all?(&:positive?)  # => true
[1, 2, 3, -4, 5].all?(&:positive?) # => false

# all? with regex
["hello", "world"].all? { |s| s =~ /o/ }  # => true
["hello", "ruby"].all? { |s| s =~ /o/ }   # => false
```

## none?

```ruby
# none? — no elements match
[1, 2, 3, 4, 5].none? { |x| x > 10 }  # => true
[1, 2, 3, 4, 5].none? { |x| x > 3 }   # => false

# none? without block — checks all falsy
[nil, false, nil].none?  # => true
[1, nil, false].none?    # => false

# none? with symbol proc
[1, 2, 3, 5, 7].none?(&:even?)  # => true
[1, 2, 3, 4, 5].none?(&:even?)  # => false

# none? with regex
["hello", "world"].none? { |s| s =~ /z/ }  # => true
["hello", "world"].none? { |s| s =~ /o/ }  # => false
```

## count

```ruby
# count without block — count all elements
[1, 2, 3, 4, 5].count  # => 5

# count with block — count matching elements
[1, 2, 3, 4, 5].count { |x| x.even? }  # => 2
[1, 2, 3, 4, 5].count(&:even?)         # => 2

# count with argument — count occurrences
[1, 2, 2, 3, 3, 3].count(2)  # => 2
[1, 2, 2, 3, 3, 3].count(3)  # => 3

# count nils
[1, nil, 2, nil, 3].count(nil)  # => 2
```

## Practical Search Patterns

### Find User by Criteria

```ruby
users = [
  {id: 1, name: "Alice", age: 30, role: "admin"},
  {id: 2, name: "Bob", age: 25, role: "user"},
  {id: 3, name: "Charlie", age: 35, role: "admin"}
]

# find by id
user = users.find { |u| u[:id] == 2 }
# => {id: 2, name: "Bob", ...}

# find admin over 30
admin = users.find { |u| u[:role] == "admin" && u[:age] > 30 }
# => {id: 3, name: "Charlie", ...}

# check if any admin exists
has_admin = users.any? { |u| u[:role] == "admin" }
# => true

# check if all users are active
all_active = users.all? { |u| u[:active] != false }
# => true
```

### Validation

```ruby
# validate array
numbers = [1, 2, 3, 4, 5]

# check all positive
all_positive = numbers.all?(&:positive?)
# => true

# check any negative
any_negative = numbers.any? { |x| x < 0 }
# => false

# check none zero
no_zeros = numbers.none?(&:zero?)
# => true
```

### Search in Strings

```ruby
emails = ["alice@example.com", "bob@test.org", "charlie@company.net"]

# find email with specific domain
email = emails.find { |e| e.include?("@test.org") }
# => "bob@test.org"

# check if any email is invalid
invalid = emails.any? { |e| !e.include?("@") }
# => false

# check if all emails have domain
all_valid = emails.all? { |e| e.include?(".") }
# => true
```

## Performance Tips

```ruby
# find/detect stops at first match — efficient
# any?/all?/none? short-circuit — stop early

# use symbol proc for simple checks
arr.any?(&:even?)
arr.all?(&:positive?)
arr.none?(&:nil?)

# use grep for pattern matching (faster than regex in block)
arr.grep(Integer)
arr.grep(/pattern/)

# for large arrays, consider using lazy enumeration
large_array.lazy.find { |x| expensive_check?(x) }
```

## کد این جلسه

`code/main.rb` — دمو searching methods.
