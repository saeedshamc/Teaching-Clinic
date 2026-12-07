# پاسخ تمرین‌های جلسه ۸۷

## آسان
```bash
rails new myapp
cd myapp
bin/rails console
> Post.all
> Post.count
> exit
```

### ۲. Console commands
```ruby
> Post.new(title: "Test")
> Post.create!(title: "Hello", body: "World")
> Post.first
> Post.where(published: true)
> Post.last.destroy
```

## متوسط
```bash
bin/rails generate scaffold Article title:string body:text published:boolean
bin/rails db:migrate
```

### ۴. Routes
```bash
bin/rails routes
# خروجی: prefix، verb، URI، controller#action
```

### ۵. Migration
```bash
bin/rails db:migrate
cat db/schema.rb  # schema نهایی
```

## سخت
```ruby
# app/models/article.rb
class Article < ApplicationRecord
  has_many :comments
  validates :title, presence: true, length: { minimum: 5 }
  validates :published, inclusion: { in: [true, false] }
end
```

### ۷. Model with FK
```bash
bin/rails generate model Comment article:references body:text
bin/rails db:migrate
```

### ۸. Destroy
```bash
bin/rails destroy scaffold Article
bin/rails db:rollback  # اگر migrate شده
```
