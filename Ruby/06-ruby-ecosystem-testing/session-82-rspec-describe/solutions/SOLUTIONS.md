# پاسخ تمرین‌های جلسه ۸۲

## آسان
```ruby
RSpec.describe Cache do
  before(:all) { @redis = Redis.new }
  before(:each) { @redis.flushdb }
  after(:all) { @redis.close }
end
```

### ۲. Subject
```ruby
# implicit
it { is_expected.to be_valid }

# explicit
subject(:user) { User.new(name: "A") }
it { expect(user.name).to eq("A") }
```

## متوسط
```ruby
it "increments counter" do
  expect { counter.increment }.to change { counter.value }.by(1)
end
```

### ۴. Shared examples
```ruby
RSpec.shared_examples "enumerable" do
  it "responds to each" do
    expect(subject).to respond_to(:each)
  end
end
```

### ۵. let!
```ruby
let!(:user) { User.create!(name: "Alice") }  # قبل از هر test ساخته می‌شود
```

## سخت
```ruby
RSpec.shared_context "with auth" do
  let(:user) { User.new(role: :admin) }
  before { login(user) }
end

RSpec.describe AdminPanel do
  include_context "with auth"
end
```

### ۷. Metadata tags
```ruby
RSpec.describe ApiTest do
  it "calls external API", :integration do
    # فقط با --tag integration اجرا شود
  end
end
```

```bash
rspec --tag integration
rspec --tag ~integration  # بدون integration
```

### ۸. Documentation format
```bash
rspec --format documentation
# خروجی درختی و خوانا
```
