# پاسخ تمرین‌های جلسه ۵۵

## آسان
مرور همهٔ مفاهیم:
- Classes، attr_accessor، inheritance
- Modules، mixins، extend، prepend
- method_missing، define_method، send
- Comparable، Enumerable، operators
- Singleton، Factory، Builder، Decorator، Adapter

### ۲. SOLID
```ruby
# SRP: separate concerns
# OCP: extend via inheritance/modules
# LSP: subclass usable as parent
# ISP: minimal interfaces
# DIP: depend on abstractions
```

## متوسط
```ruby
class Singleton; def self.instance; @instance ||= new; end; end
class Factory; def self.create(type); case type; when :dog then Dog.new; end; end; end
```

### ۴. Anti-patterns
```ruby
# God Object → separate classes
# Feature Envy → move logic
# Primitive Obsession → use proper types
# Shotgun Surgery → polymorphism
```

## سخت
```ruby
# Capstone: combine all patterns
class Store
  include Enumerable
  # products, customers, orders with full hierarchy
end
```

### ۶. Code review
- Check SOLID compliance
- Look for anti-patterns
- Verify encapsulation
- Test inheritance vs composition choices
