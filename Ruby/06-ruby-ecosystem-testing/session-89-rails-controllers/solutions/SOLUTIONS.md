# پاسخ تمرین‌های جلسه ۸۹

## آسان
```ruby
class PostsController < ApplicationController
  before_action :set_post, only: %i[show edit update destroy]

  private
  def set_post
    @post = Post.find(params[:id])
  end
end
```

### ۲. بررسی scaffold
```bash
bin/rails generate scaffold Post title:string body:text
# فایل app/controllers/posts_controller.rb را ببینید
```

## متوسط
```ruby
def post_params
  params.require(:post).permit(:title, :body, :published, :category_id)
end
```

### ۴. render/redirect
```ruby
def create
  @post = Post.new(post_params)
  if @post.save
    redirect_to @post, notice: "Created!"
  else
    render :new, status: :unprocessable_entity
  end
end
```

### ۵. Flash
```erb
<% flash.each do |type, msg| %>
  <div class="flash <%= type %>"><%= msg %></div>
<% end %>
```

## سخت
```ruby
before_action :authenticate_user!

def authenticate_user!
  redirect_to login_path unless session[:user_id]
end
```

### ۷. Nested resources
```ruby
# routes.rb
resources :posts do
  resources :comments
end

# comments_controller.rb
before_action :set_post

def set_post
  @post = Post.find(params[:post_id])
end
```

### ۸. Custom actions
```ruby
# routes.rb
resources :posts do
  member do
    patch :publish
    patch :archive
  end
end

# controller
def publish
  @post.update(published: true)
  redirect_to @post
end
```
