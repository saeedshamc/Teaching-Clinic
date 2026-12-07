# پاسخ تمرین‌های جلسه ۴۶

## آسان
```ruby
def method_missing(name, *args)
  if name.to_s.start_with?("get_")
    instance_variable_get("@#{name.to_s.sub("get_", "")}")
  end
end
```

### ۲. respond_to_missing?
```ruby
def respond_to_missing?(name, include_private = false)
  name.to_s.start_with?("get_") || super
end
```

## متوسط
```ruby
class Proxy
  def method_missing(name, *args)
    @target.send(name, *args)
  end
end
```

### ۴. DSL
```ruby
def method_missing(name, *args, &block)
  if block_given?
    @settings[name] = Config.new
    @settings[name].instance_eval(&block)
  end
end
```

## سخت
```ruby
def method_missing(name, *args)
  if name.to_s =~ /^where_(\w+)$/
    @conditions << "#{name} = #{args.first}"
    self
  end
end
```

### ۶. ORM-like
```ruby
def self.find_by(field, value)
  new.tap { |m| m.instance_variable_set("@#{field}", value) }
end
```
