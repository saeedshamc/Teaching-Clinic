# جلسه ۸۳ — RSpec Matchers

## اهداف یادگیری
- Matcherهای built-in RSpec
- `eq` / `eql` / `equal` / `be`
- `include` / `match` / `start_with` / `end_with`
- `be_within` / `be >` / `be <`
- `change` / `output` / `raise_error`
- Custom matchers
- Compound matchers (`and` / `or`)

## Equality Matchers

```ruby
expect(5).to eq(5)              # ==
expect(5).to eql(5)             # == + class
expect(obj).to equal(obj2)      # equal? (object identity)
expect(5).to be(5)              # be → equal (برای fixnum)
expect("hello").to be_a(String)
expect(obj).to be_an_instance_of(String)
expect(5).to be_kind_of(Numeric)
expect(obj).to respond_to(:name)
```

## Collection Matchers

```ruby
expect([1,2,3]).to include(2)
expect([1,2,3]).to include(2, 3)
expect({a: 1}).to include(:a)
expect([1,2]).to match_array([2,1])   # ترتیب مهم نیست
expect([1,2]).to contain_exactly(2,1)
expect([]).to be_empty
expect([1]).not_to be_empty
expect([1,2,3]).to all(be > 0)
expect([1,2,3]).to all(be_a(Integer))
```

## String Matchers

```ruby
expect("hello").to match(/ell/)
expect("hello").to start_with("he")
expect("hello").to end_with("lo")
expect("hello").to include("ell")
```

## Numeric Matchers

```ruby
expect(5).to be > 3
expect(5).to be >= 5
expect(5).to be < 10
expect(5).to be <= 5
expect(5).to be_between(1, 10).inclusive
expect(3.14).to be_within(0.01).of(Math::PI)
```

## Exception Matchers

```ruby
expect { raise "err" }.to raise_error(RuntimeError)
expect { raise "err" }.to raise_error("err")
expect { raise ArgumentError, "bad" }.to raise_error(ArgumentError, "bad")
expect { 1/0 }.to raise_error(ZeroDivisionError)
```

## Change Matcher

```ruby
expect { user.save }.to change { user.persisted? }.from(false).to(true)
expect { counter.increment }.to change { counter.value }.by(1)
expect { list.push(1) }.to change { list.size }.by(1)
expect { obj }.not_to change { obj.value }
```

## Output Matcher

```ruby
expect { puts "hi" }.to output("hi\n").to_stdout
expect { warn "err" }.to output(/err/).to_stderr
expect { }.to output("").to_stdout
```

## Compound Matchers

```ruby
expect(user).to be_valid.and be_active
expect(name).to start_with("A").or start_with("B")
expect([1,2,3]).to all(be > 0).and include(2)
```

## Custom Matcher

```ruby
RSpec::Matchers.define :be_a_multiple_of do |expected|
  match do |actual|
    actual % expected == 0
  end

  failure_message do |actual|
    "expected #{actual} to be a multiple of #{expected}"
  end
end

expect(10).to be_a_multiple_of(5)
expect(7).not_to be_a_multiple_of(5)
```

## Predicate Matchers

```ruby
# خودکار از predicate methods
expect(user).to be_valid      # user.valid?
expect(list).to be_empty      # list.empty?
expect(order).to be_shipped   # order.shipped?
expect(obj).to have_key(:id)  # obj.key?(:id)
```

## Demo

`code/main.rb` را اجرا کنید.

## پروژهٔ عملی

`project/PROJECT.md`
