# پاسخ تمرین‌های جلسه ۸۴

## آسان
```ruby
let(:service) { double("PaymentService") }
allow(service).to receive(:charge).and_return(true)
```

### ۲. instance_double
```ruby
let(:user) { instance_double(User, name: "Alice", valid?: true) }
# فقط متدهای واقعی User قابل stub هستند
```

## متوسط
```ruby
expect(api).to receive(:charge).with(100.0).and_return(true)
expect(api).to receive(:charge).with(50.0).and_return(false)
```

### ۴. Multiple returns
```ruby
allow(api).to receive(:status).and_return("ok", "error", "ok")
api.status # => "ok"
api.status # => "error"
api.status # => "ok"
```

### ۵. and_raise
```ruby
allow(api).to receive(:connect).and_raise(ConnectionError, "timeout")
expect { client.connect }.to raise_error(ConnectionError)
```

## سخت
```ruby
RSpec.describe Config do
  it "uses test URL" do
    stub_const("API_URL", "https://test.example.com")
    expect(Config.api_url).to eq("https://test.example.com")
  end
end
```

### ۷. Nested mocks
```ruby
inner = double("Inner", value: 42)
outer = double("Outer")
allow(outer).to receive(:get_inner).and_return(inner)

expect(outer.get_inner.value).to eq(42)
```

### ۸. Exact call count
```ruby
expect(notifier).to receive(:send_email).once
user.register
```
