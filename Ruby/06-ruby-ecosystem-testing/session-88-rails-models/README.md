# جلسه ۸۸ — Rails Models و ActiveRecord

## اهداف یادگیری
- ActiveRecord چیست — ORM Rails
- Associations: `has_many`، `belongs_to`، `has_one`، `has_and_belongs_to_many`
- Validations
- Scopes و query methods
- Callbacks
- Migrations

## Associations

```ruby
class User < ApplicationRecord
  has_many :posts, dependent: :destroy
  has_many :comments
  has_one :profile
end

class Post < ApplicationRecord
  belongs_to :user
  has_many :comments, dependent: :destroy
  has_and_belongs_to_many :tags
end

class Comment < ApplicationRecord
  belongs_to :post
  belongs_to :user
end
```

استفاده:
```ruby
user.posts          # همهٔ پست‌های user
post.comments       # کامنت‌های post
post.user           # نویسندهٔ post
user.posts.create(title: "New")  # ساخت post برای user
```

## Validations

```ruby
class Post < ApplicationRecord
  validates :title, presence: true, length: { minimum: 3, maximum: 100 }
  validates :body, presence: true
  validates :published, inclusion: { in: [true, false] }
  validates :slug, uniqueness: true, format: { with: /\A[a-z0-9-]+\z/ }
  validates :views, numericality: { greater_than_or_equal_to: 0 }
end
```

```ruby
post.valid?        # false اگر validation fail
post.errors        # جزئیات خطاها
post.errors[:title] # ["can't be blank"]
```

## Query Methods

```ruby
Post.all                    # همه
Post.first                  # اولی
Post.last                   # آخری
Post.find(1)                # بر اساس id (یا raise)
Post.find_by(title: "Hi")   # اولین match یا nil
Post.where(published: true) # فیلتر
Post.where("views > ?", 100) # SQL fragment
Post.order(created_at: :desc)
Post.limit(10)
Post.offset(20)
Post.count
Post.exists?(title: "Hi")
Post.pluck(:title)          # فقط ستون‌ها
Post.select(:id, :title)
```

## Scopes

```ruby
class Post < ApplicationRecord
  scope :published, -> { where(published: true) }
  scope :recent, -> { order(created_at: :desc) }
  scope :popular, -> { where("views > ?", 1000) }
  scope :by_author, ->(user) { where(user: user) }
end

Post.published.recent
Post.by_author(current_user)
```

## Callbacks

```ruby
class Post < ApplicationRecord
  before_validation :set_slug
  before_save :sanitize_body
  after_create :notify_followers
  after_save :touch_user
  before_destroy :check_deletable

  private

  def set_slug
    self.slug = title.parameterize if slug.blank?
  end
end
```

## Migrations

```ruby
# db/migrate/xxx_create_posts.rb
class CreatePosts < ActiveRecord::Migration[8.1]
  def change
    create_table :posts do |t|
      t.string :title, null: false
      t.text :body
      t.boolean :published, default: false
      t.references :user, foreign_key: true
      t.timestamps
    end
    add_index :posts, :slug, unique: true
  end
end
```

```bash
bin/rails db:migrate
bin/rails db:rollback
bin/rails db:migrate:status
```

## Demo

`code/main.rb` را اجرا کنید — یک Rails app با مدل‌های واقعی تست می‌شود.

## پروژهٔ عملی

`project/PROJECT.md`
