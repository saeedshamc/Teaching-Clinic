# پاسخ تمرین‌های جلسه ۵۲

## آسان
```ruby
class AnimalFactory
  def self.create(type, name)
    case type
    when :dog then Dog.new(name)
    when :cat then Cat.new(name)
    end
  end
end
```

### ۲. Factory method
```ruby
class Notification
  def self.create(type, message)
    case type
    when :email then EmailNotification.new(message)
    end
  end
end
```

## متوسط
```ruby
class UserBuilder
  def name(value); @name = value; self; end
  def build; User.new(self); end
end
```

### ۴. Fluent interface
```ruby
Query.new.where(:name, "Alice").limit(10).to_sql
```

## سخت
```ruby
class UIFactory
  def create_button; raise NotImplementedError; end
end
class WindowsFactory < UIFactory
  def create_button; WindowsButton.new; end
end
```

### ۶. Document builder
```ruby
DocumentBuilder.new
  .title("My Doc")
  .add_paragraph("Text")
  .add_heading("Section")
  .build
```
