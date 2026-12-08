# پاسخ تمرین‌های جلسه ۸۸

## آسان
```ruby
class User < ApplicationRecord
  has_many :posts
end

class Post < ApplicationRecord
  belongs_to :user
end
```

### ۲. Validations
```ruby
validates :title, presence: true, length: { minimum: 3 }
validates :email, format: { with: /\A[\w.]+@[\w.]+\.\w+\z/ }
validates :age, numericality: { greater_than: 0 }
```

## متوسط
```ruby
scope :published, -> { where(published: true) }
scope :recent, -> { order(created_at: :desc) }
scope :popular, -> { where("views > ?", 1000) }

Post.published.recent.popular
```

### ۴. Callbacks
```ruby
before_save :generate_slug
after_create :send_welcome_email
```

### ۵. HABTM
```ruby
class Post < ApplicationRecord
  has_and_belongs_to_many :tags
end

class Tag < ApplicationRecord
  has_and_belongs_to_many :posts
end
```

## سخت
```ruby
class User < ApplicationRecord
  has_many :comments
  has_many :commented_posts, through: :comments, source: :post
end
```

### ۷. Migration
```ruby
create_table :posts do |t|
  t.string :slug, null: false
  t.references :user, null: false, foreign_key: true
  t.index :slug, unique: true
end
```

### ۸. Query optimization
```ruby
# N+1 problem
Post.all.each { |p| p.user.name }  # N+1 queries

# Solution
Post.includes(:user).each { |p| p.user.name }  # 2 queries
Post.joins(:user).where(users: { active: true })  # JOIN
```
