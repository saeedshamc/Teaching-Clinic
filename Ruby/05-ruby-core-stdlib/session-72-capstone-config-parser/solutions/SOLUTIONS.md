# پاسخ تمرین‌های جلسه ۷۲

## آسان
```ruby
def parse(content)
  content.each_line do |line|
    line = line.strip
    next if line.empty? || line.start_with?("#")

    if line =~ /^\[(.+)\]$/
      @current_section = $1
    elsif line =~ /^([^=]+)=(.*)$/
      @data[@current_section][$1.strip] = $2.strip
    end
  end
end
```

### ۲. Type inference
```ruby
case value
when /^true$/i then true
when /^false$/i then false
when /^\d+$/ then value.to_i
when /^\d+\.\d+$/ then value.to_f
else value
end
```

## متوسط
```ruby
def substitute_env_vars(value)
  value.gsub(/\$\{([^}]+)\}/) do
    var = $1
    if var.include?(":-")
      name, default = var.split(":-", 2)
      ENV[name] || default
    else
      ENV[var] || $&
    end
  end
end
```

### ۴. Validation
```ruby
def validate
  @data.each do |section, keys|
    keys.each do |key, value|
      @errors << "Missing required: #{section}.#{key}" if value.nil?
    end
  end
end
```

### ۵. Export
```ruby
def to_json
  JSON.pretty_generate(@data)
end

def to_yaml
  YAML.dump(@data)
end
```

## سخت
```ruby
# Nested sections
# [parent.child]
# key = value
# => { parent: { child: { key: value } } }
```

### ۷. Config merging
```ruby
def merge(other_config)
  @data.deep_merge(other_config.to_h)
end
```

### ۸. Config diff
```ruby
def diff(other)
  @data.keys | other.keys do |key|
    # compare values
  end
end
```
