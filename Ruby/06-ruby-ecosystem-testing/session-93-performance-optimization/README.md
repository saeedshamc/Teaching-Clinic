# جلسه ۹۳ — Performance Optimization در Ruby

## اهداف یادگیری
- اندازه‌گیری قبل از بهینه‌سازی (Benchmark, Benchmark-ips)
- بهینه‌سازی string operations
- memoization و caching
- algorithmic improvements
- object allocation کاهش
- `each` vs `map` vs `each_with_object`
- frozen objects و memory
- profiling با RubyProf یا simple timing

## قانون طلایی

> " Premature optimization is the root of all evil " —Donald Knuth

اول اندازه بگیر، بعد بهینه کن.

## Benchmark

```ruby
require 'benchmark'

result = Benchmark.measure do
  100_000.times { "hello" + "world" }
end
puts result.real  # ثانیه
```

## Benchmark-ips

```ruby
require 'benchmark/ips'

Benchmark.ips do |x|
  x.report("concat") { "a" + "b" }
  x.report("interpolation") { "#{'a'}#{'b'}" }
  x.report("<<") { s = "a"; s << "b" }
  x.compare!
end
```

## String optimization

```ruby
# کند
result = ""
array.each { |s| result += s }

# سریع
result = array.join

# یا
result = +""
array.each { |s| result << s }
```

## Memoization

```ruby
class Fibonacci
  def initialize
    @cache = {}
  end

  def fib(n)
    @cache[n] ||= n <= 1 ? n : fib(n - 1) + fib(n - 2)
  end
end
```

## Frozen objects

```ruby
CONFIG = { host: "localhost" }.freeze
# CONFIG[:host] = "x"  # FrozenError
```

## Symbol vs String keys

```ruby
# Symbol — immutable، faster lookup
{ name: "Ali" }[:name]

# String — mutable، نیاز به dup
{ "name" => "Ali" }["name"]
```

## each_with_object vs map+reduce

```ruby
# کندتر — allocations بیشتر
result = array.map { |x| x * 2 }.select { |x| x > 4 }.reduce(:+)

# سریع‌تر — یک pass
result = array.each_with_object([]) do |x, acc|
  doubled = x * 2
  acc << doubled if doubled > 4
end.sum
```

## پروژه جلسه

`project/PROJECT.md` را بخوانید.
