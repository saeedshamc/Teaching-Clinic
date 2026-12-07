# پاسخ تمرین‌های جلسه ۸۳

## آسان
```ruby
expect(5).to eq(5)        # ==
expect(5).to eql(5)       # == + class
expect(obj).to equal(obj2) # object_id

arr = [1, 2, 3]
expect(arr).to include(2)
hash = { a: 1, b: 2 }
expect(hash).to include(:a)
```

## متوسط
```ruby
expect { user.activate }.to change { user.active? }.from(false).to(true)
expect { counter.increment }.to change { counter.value }.by(1)
```

### ۴. Output
```ruby
expect { puts "hello" }.to output("hello\n").to_stdout
expect { warn "oops" }.to output(/oops/).to_stderr
```

### ۵. Compound
```ruby
expect(user).to be_valid.and be_active
expect(score).to be > 50.or be_nil
```

## سخت
```ruby
RSpec::Matchers.define :be_a_valid_email do
  match do |actual|
    actual =~ /\A[\w.]+@[\w.]+\.\w+\z/
  end
end

expect("user@example.com").to be_a_valid_email
```

### ۷. be_within
```ruby
expect(Math::PI).to be_within(0.001).of(3.14159)
expect(0.1 + 0.2).to be_within(0.0001).of(0.3)
```

### ۸. Nested collections
```ruby
expect(orders).to all(include(:id, :total))
expect(users.map(&:emails)).to all(all(match(/@/)))
```
