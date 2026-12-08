# جلسه ۸۹ — Rails Controllers و Views

## اهداف یادگیری
- Controller actions و lifecycle
- Strong Parameters (`params.require.permit`)
- `before_action` filters
- `render` و `redirect_to`
- RESTful actions
- ERB views و helpers
- Flash messages
- Testing controllers با Integration Session

## Controller Lifecycle

```
Request → Router → before_action → action → render/redirect → Response
```

## RESTful Actions

```ruby
class PostsController < ApplicationController
  before_action :set_post, only: [:show, :edit, :update, :destroy]

  def index
    @posts = Post.recent
  end

  def show; end

  def new
    @post = Post.new
  end

  def create
    @post = Post.new(post_params)
    if @post.save
      redirect_to @post, notice: "Post created!"
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit; end

  def update
    if @post.update(post_params)
      redirect_to @post, notice: "Post updated!"
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @post.destroy
    redirect_to posts_path, notice: "Post deleted!"
  end

  private

  def set_post
    @post = Post.find(params[:id])
  end

  def post_params
    params.require(:post).permit(:title, :body, :published)
  end
end
```

## Strong Parameters

```ruby
# بدون strong params — خطرناک!
Post.create(params[:post])  # mass assignment attack

# با strong params — امن
params.require(:post).permit(:title, :body)  # فقط این فیلدها
```

## render و redirect_to

```ruby
def show
  @post = Post.find(params[:id])
  render :special_view    # رندر template خاص
  render plain: "text"    # plain text
  render json: @post      # JSON
  render status: :not_found
end

def create
  # ...
  redirect_to post_path(@post)       # redirect به show
  redirect_to posts_path             # redirect به index
  redirect_back fallback_location: root_path
end
```

## before_action

```ruby
before_action :authenticate_user!     # برای همه
before_action :set_post, only: [:show, :edit]
before_action :require_admin, only: [:destroy]
skip_before_action :verify_authenticity_token, only: [:api_endpoint]
```

## ERB Views

```erb
<!-- app/views/posts/index.html.erb -->
<h1>Posts</h1>
<% @posts.each do |post| %>
  <div class="post">
    <h2><%= link_to post.title, post %></h2>
    <p><%= truncate(post.body, length: 100) %></p>
  </div>
<% end %>
<%= link_to "New Post", new_post_path %>
```

```erb
<!-- app/views/posts/_form.html.erb -->
<%= form_with model: post do |f| %>
  <%= f.label :title %>
  <%= f.text_field :title %>
  <%= f.label :body %>
  <%= f.text_area :body %>
  <%= f.submit %>
<% end %>
```

## Flash Messages

```ruby
redirect_to posts_path, notice: "Success!"
redirect_to posts_path, alert: "Error!"
```

```erb
<% flash.each do |type, message| %>
  <div class="flash <%= type %>"><%= message %></div>
<% end %>
```

## Helpers

```ruby
# app/helpers/posts_helper.rb
module PostsHelper
  def post_excerpt(post, length = 100)
    truncate(post.body, length: length)
  end

  def published_badge(post)
    post.published? ? "🟢 Published" : "🟡 Draft"
  end
end
```

## Demo

`code/main.rb` را اجرا کنید — controller و viewها با Integration Session تست می‌شوند.

## پروژهٔ عملی

`project/PROJECT.md`
