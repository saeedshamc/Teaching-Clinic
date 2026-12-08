# پاسخ تمرین‌های جلسه ۱۰۳

## آسان

### ۱
```ruby
class QueryBuilder
  def delete
    @type = :delete
    self
  end

  def update(set_clause)
    @type = :update
    @set = set_clause
    self
  end

  def to_sql
    case @type
    when :delete then "DELETE FROM #{@table}#{where_clause}"
    when :update then "UPDATE #{@table} SET #{@set}#{where_clause}"
    else super
    end
  end
end
```

### ۲
```ruby
VOID_TAGS = %w[input img br hr meta link].freeze

def tag(name, attrs = {}, &block)
  if VOID_TAGS.include?(name.to_s)
    @output << "<#{name}#{attrs.map { |k,v| " #{k}=\"#{v}\"" }.join}>"
  else
    # normal tag
  end
end
```

## متوسط

### ۳
```ruby
def method_missing(name, *args)
  if name.to_s.start_with?("where_")
    column = name.to_s.delete_prefix("where_")
    @conditions << "#{column} = '#{args.first}'"
    self
  else
    super
  end
end
```

### ۴
```ruby
def validate(&block)
  @validations << block
end

def valid?
  @validations.all? { |v| instance_exec(&v) }
end
```

## سخت

### ۵
```ruby
def depends_on(*task_names)
  @current[:depends_on] = task_names
end
```

### ۶
```ruby
class TestDSL
  def initialize
    @tests = []
  end

  def test(name, &block)
    @tests << { name: name, block: block }
  end

  def run
    @tests.each do |t|
      puts "Running: #{t[:name]}"
      instance_exec(&t[:block])
    end
  end
end
```
