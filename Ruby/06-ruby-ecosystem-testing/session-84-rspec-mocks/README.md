# جلسه ۸۴ — RSpec Mocks و Doubles

## اهداف یادگیری
- `double` برای fake objects
- `instance_double` برای verified doubles
- `allow` و `expect` برای stubbing
- `receive` و `with` برای argument matching
- Mock vs Stub در RSpec
- `and_call_original` / `and_return` / `and_raise`

## double (unverified)

```ruby
RSpec.describe ApiClient do
  let(:http) { double("HTTP") }

  it "fetches data" do
    allow(http).to receive(:get).and_return("response")
    client = ApiClient.new(http)
    expect(client.fetch).to eq("response")
  end
end
```

## instance_double (verified)

```ruby
let(:user) { instance_double(User, name: "Alice", admin?: false) }

# فقط متدهایی که User واقعاً دارد accept می‌شود
allow(user).to receive(:save).and_return(true)
```

## allow vs expect

```ruby
# Stub — فقط پاسخ می‌دهد (no expectation)
allow(http).to receive(:get).and_return("data")

# Mock — انتظار interaction
expect(http).to receive(:get).with("/users").and_return("data")
```

## receive با آرگومان

```ruby
expect(api).to receive(:charge).with(100.0).and_return(true)
expect(api).to receive(:refund).with("txn_123")
expect(api).to receive(:call).with(anything).exactly(3).times
```

## and_return / and_raise / and_call_original

```ruby
allow(api).to receive(:status).and_return("ok")
allow(api).to receive(:fail).and_raise(StandardError, "error")
allow(api).to receive(:real_method).and_call_original
```

## as_stubbed_const برای class-level stubs

```ruby
stub_const("API_URL", "https://test.example.com")
```

##allow vs expect — چه زمانی؟

- `allow` → وقتی فقط به خروجی نیاز دارید (stub)
- `expect` → وقتی interaction مهم است (mock)

```ruby
# خوب — فقط نتیجه مهم است
allow(payment).to receive(:charge).and_return(true)
result = processor.checkout
expect(result).to be_success

# خوب — interaction مهم است
expect(notifier).to receive(:send_email).with(user.email)
user.register
```

## Demo

`code/main.rb` را اجرا کنید.

## پروژهٔ عملی

`project/PROJECT.md`
