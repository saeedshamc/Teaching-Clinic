# جلسه ۸۱ — RSpec مقدمه

## اهداف یادگیری
- RSpec چیست و چرا Minitest جایگزین نیست بلکه مکمل است
- ساختار `describe` / `context` / `it`
- `expect(...).to` و matcherهای پایه
- `before` / `after` / `let`
- اجرای با `rspec`

## RSpec vs Minitest

| Minitest | RSpec |
|---|---|
| `assert_equal exp, act` | `expect(act).to eq(exp)` |
| کلاس inheriting Test | `describe` blocks |
| `def test_x` | `it "does x"` |
| procedural | BDD-style (readable) |

## ساختار پایه

```ruby
require 'rspec'

RSpec.describe Calculator do
  describe "#add" do
    it "adds two numbers" do
      calc = Calculator.new
      expect(calc.add(2, 3)).to eq(5)
    end
  end
end
```

## describe و context

```ruby
RSpec.describe User do
  describe "#name" do          # instance method
    it "returns the name" do
      # ...
    end
  end

  describe ".find" do          # class method
    it "finds by id" do
      # ...
    end
  end

  context "when user is admin" do
    it "has full access" do
      # ...
    end
  end

  context "when user is guest" do
    it "has limited access" do
      # ...
    end
  end
end
```

## let و before

```ruby
RSpec.describe Calculator do
  let(:calc) { Calculator.new }        # lazy memoized
  let!(:user) { User.create!(name: "A") } # eager (before each)

  before do
    calc.reset
  end

  it "works" do
    expect(calc.add(1, 2)).to eq(3)
  end
end
```

## Matcherهای پایه

```ruby
expect(5).to eq(5)                    # ==
expect(5).to eql(5)                   # == + class
expect(5).not_to eq(6)
expect([1,2]).to include(1)
expect("hello").to match(/ell/)
expect(3.14).to be_within(0.01).of(Math::PI)
expect { raise "err" }.to raise_error(RuntimeError)
```

## اجرا

```bash
rspec                          # همهٔ specها
rspec spec/calculator_spec.rb  # فایل خاص
rspec --format documentation   # خروجی خوانا
rspec --fail-fast              # توقف در اولین شکست
```

## ساختار پروژه

```
project/
├── lib/
│   └── calculator.rb
└── spec/
    ├── spec_helper.rb
    └── calculator_spec.rb
```

## Demo

`code/main.rb` را اجرا کنید — یک spec واقعی با rspec اجرا می‌شود.

## پروژهٔ عملی

`project/PROJECT.md`
