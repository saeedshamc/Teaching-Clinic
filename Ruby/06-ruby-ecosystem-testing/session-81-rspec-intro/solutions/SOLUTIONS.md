# پاسخ تمرین‌های جلسه ۸۱

## آسان
```ruby
require 'rspec'

RSpec.describe StringUtils do
  let(:utils) { StringUtils.new }

  describe "#reverse" do
    it "reverses a string" do
      expect(utils.reverse("hello")).to eq("olleh")
    end
  end
end
```

### ۲. before/let
```ruby
RSpec.describe User do
  let(:user) { User.new(name: "Alice", age: 30) }

  before do
    user.activate
  end

  it "is active" do
    expect(user).to be_active
  end
end
```

## متوسط
```ruby
RSpec.describe AccessControl do
  context "when admin" do
    let(:user) { User.new(role: :admin) }
    it "can delete" do
      expect(user.can_delete?).to be true
    end
  end

  context "when guest" do
    let(:user) { User.new(role: :guest) }
    it "cannot delete" do
      expect(user.can_delete?).to be false
    end
  end
end
```

### ۴. raise_error
```ruby
expect { calc.divide(1, 0) }.to raise_error(ArgumentError, "Division by zero")
```

### ۵. be_within
```ruby
expect(Math::PI).to be_within(0.01).of(3.14)
```

## سخت
```ruby
RSpec.shared_examples "a comparable" do
  it "compares equal objects" do
    expect(subject).to eq(subject.dup)
  end
end

RSpec.describe Product do
  it_behaves_like "a comparable"
end
```

### ۷. aggregate_failures
```ruby
it "has valid attributes", :aggregate_failures do
  expect(user.name).to eq("Alice")
  expect(user.age).to eq(30)
  expect(user.email).to match(/@/)
end
```

### ۸. Documentation-style
```ruby
RSpec.describe Calculator do
  describe "#add" do
    it "returns the sum of two positive numbers" do
      expect(calc.add(2, 3)).to eq(5)
    end

    it "handles negative numbers correctly" do
      expect(calc.add(-2, -3)).to eq(-5)
    end
  end
end
```
