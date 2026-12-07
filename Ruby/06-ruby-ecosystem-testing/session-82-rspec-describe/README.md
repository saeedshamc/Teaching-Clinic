# جلسه ۸۲ — RSpec: describe، context، it و Hooks

## اهداف یادگیری
- `describe` در سطوح مختلف (class، method، feature)
- `context` برای سناریوها و branchها
- `it` و naming conventions
- Hooks: `before(:each)`، `before(:all)`، `after`
- `let` vs `let!` vs `subject`
- Shared examples و shared context
- Metadata و focused/pending specs

## ساختار تو در تو

```ruby
RSpec.describe OrderProcessor do          # سطح کلاس
  describe "#process" do                  # متد instance
    context "when order is valid" do      # سناریو
      it "charges the customer" do
        # ...
      end
    end

    context "when order is invalid" do
      it "rejects the order" do
        # ...
      end
    end
  end

  describe ".new" do                      # متد کلاس
    it "requires a payment gateway" do
      # ...
    end
  end
end
```

## Naming convention

- `describe` → نام کلاس یا متد
- `context` → شرایط ("when..."، "with..."، "without...")
- `it` → رفتار مورد انتظار (جملهٔ مثبت)

```ruby
context "when the cart is empty" do
  it "returns zero total" do
  end
end
```

## Hooks

```ruby
RSpec.describe Database do
  before(:all) do          # یک بار قبل از همه
    @db = Database.connect
  end

  before(:each) do         # قبل از هر test
    @db.clean
  end

  after(:each) do
    # cleanup per test
  end

  after(:all) do
    @db.close
  end

  it "works" do
    # ...
  end
end
```

## let و subject

```ruby
RSpec.describe Calculator do
  subject(:calc) { Calculator.new }
  let(:numbers) { [1, 2, 3] }
  let!(:setup_data) { create_data }  # eager

  it "adds" do
    expect(calc.add(1, 2)).to eq(3)
  end

  # subject ضمنی — expect بدون subject
  it { is_expected.to respond_to(:add) }
end
```

## Shared Examples

```ruby
RSpec.shared_examples "a validatable" do
  it "is valid with correct attributes" do
    expect(subject).to be_valid
  end
end

RSpec.describe User do
  it_behaves_like "a validatable"
end

RSpec.describe Product do
  it_behaves_like "a validatable"
end
```

## Metadata و Focus

```ruby
RSpec.describe SlowTest do
  it "takes long", :slow do
    # فقط با tag اجرا شود
  end

  fit "focused test" do     # فقط این اجرا شود (fit = focused it)
    # ...
  end

  xit "pending test" do     # skip شود
    # ...
  end
end
```

اجرا با tag:
```bash
rspec --tag slow
rspec --tag ~slow          # همه به‌جز slow
```

## Demo

`code/main.rb` را اجرا کنید.

## پروژهٔ عملی

`project/PROJECT.md`
