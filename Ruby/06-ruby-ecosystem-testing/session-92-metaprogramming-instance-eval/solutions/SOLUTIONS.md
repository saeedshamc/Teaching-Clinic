# پاسخ تمرین‌های جلسه ۹۲

## آسان

### ۱
```ruby
obj = Object.new
obj.instance_eval do
  def hello
    "hello from instance_eval"
  end
end
puts obj.hello
```

### ۲
```ruby
class Foo; end
Foo.class_eval do
  attr_accessor :name, :age
end
```

## متوسط

### ۳
```ruby
class ClassFactory
  def self.create(name, superclass = Object, &block)
    klass = Class.new(superclass)
    klass.class_eval(&block) if block
    Object.const_set(name, klass)
    klass
  end
end

Animal = ClassFactory.create(:Animal) do
  def speak; "..."; end
end
```

### ۴
```ruby
obj = Object.new
obj.instance_variable_set(:@count, 0)
obj.instance_exec(10) do |increment|
  @count += increment
end
puts obj.instance_variable_get(:@count)  # 10
```

## سخت

### ۵
```ruby
class ModelDSL
  def self.define(name, &block)
    Class.new do
      include ActiveModel::Model rescue nil
      class_eval(&block)
    end.tap { |k| Object.const_set(name, k) }
  end
end
```

### ۶
```ruby
obj = Object.new
obj.instance_variable_set(:@secret, "hidden")

# block form — self = obj
obj.instance_eval { @secret }  # "hidden"

# string form — هم self = obj ولی خطرناک‌تر
obj.instance_eval('@secret')   # "hidden"

# تفاوت: string form می‌تواند هر کد Ruby را اجرا کند
# obj.instance_eval('system("rm -rf /")') — خطرناک!
```
