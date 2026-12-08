# جلسه ۹۱ — Metaprogramming: method_missing و respond_to_missing

## اهداف یادگیری
- `method_missing` برایtaken (interception)
- `respond_to_missing?` برای سازگاری با `respond_to?`
- ساخت proxy / decorator داینامیک
- DSL با method_missing
- خطرات method_missing (پنهان کردن باگ‌ها)
- `BasicObject` و `method_missing` زنجیره

## method_missing چیست؟

وقتی متدی روی object پیدا نشود، Ruby `method_missing` را صدا می‌زند.
به‌جای خطا می‌توانید منطق دلخواه اجرا کنید.

```ruby
class Flexible
  def method_missing(name, *args, &block)
    puts "متد #{name} با آرگومان‌های #{args.inspect} صدا زده شد"
    "نتیجه داینامیک"
  end

  def respond_to_missing?(name, include_private = false)
    true  # همه متدها "پاسخگو" هستند
  end
end
```

## respond_to_missing؟

بدون آن `obj.respond_to?(:foo)` همیشه `false` است حتی اگر `method_missing` آن را هندل کند.
این متد به `respond_to?` می‌گوید کدام نام‌ها "واقعاً" پشتیبانی می‌شوند.

## الگوی اصلی: name-based dispatch

```ruby
class Router
  def method_missing(name, *args)
    if name.to_s.start_with?("get_")
      resource = name.to_s.delete_prefix("get_")
      "دریافت #{resource}: #{args.inspect}"
    else
      super  # متد واقعاً نیست → NoMethodError
    end
  end

  def respond_to_missing?(name, include_private = false)
    name.to_s.start_with?("get_") || super
  end
end
```

## Decorator با method_missing

```ruby
class LoggingDecorator
  def initialize(target)
    @target = target
  end

  def method_missing(name, *args, &block)
    puts "→ #{name}(#{args.inspect})"
    result = @target.send(name, *args, &block)
    puts "← #{result.inspect}"
    result
  end

  def respond_to_missing?(name, include_private = false)
    @target.respond_to?(name) || super
  end
end
```

## خطرات

- `method_missing` بدون `super` → خطاهای مرموز
- پنهان کردن typo → bugهای سخت
- performance overhead روی متدهای ناموجود

## پروژه جلسه

`project/PROJECT.md` را بخوانید.
