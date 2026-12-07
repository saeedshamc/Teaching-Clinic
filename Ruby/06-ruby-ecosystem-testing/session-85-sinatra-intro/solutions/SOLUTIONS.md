# پاسخ تمرین‌های جلسه ۸۵

## آسان
```ruby
get '/hello' do
  'Hello World!'
end

get '/users/:id' do
  "User ID: #{params[:id]}"
end
```

## متوسط
```ruby
get '/search' do
  query = params[:q]  # ?q=ruby
  # ...
end

post '/users' do
  name = params[:name]  # form data
  # ...
end
```

### ۴. ERB
```erb
<!-- views/user.erb -->
<h1><%= @user.name %></h1>
<p><%= @user.email %></p>
```

```ruby
get '/user/:id' do
  @user = User.find(params[:id])
  erb :user
end
```

### ۵. halt
```ruby
get '/users/:id' do
  user = User.find_by(id: params[:id])
  halt 404, "User not found" unless user
  user.to_json
end
```

## سخت
```ruby
helpers do
  def current_user
    @current_user ||= User.find_by(id: session[:user_id])
  end

  def require_login!
    halt 401, "Unauthorized" unless current_user
  end
end

get '/dashboard' do
  require_login!
  erb :dashboard
end
```

### ۷. Middleware
```ruby
use Rack::Logger
use Rack::Session::Cookie, secret: "secret"
```

### ۸. RESTful API
```ruby
get '/api/users' do
  User.all.to_json
end

get '/api/users/:id' do
  User.find(params[:id]).to_json
end

post '/api/users' do
  User.create(params).to_json
end

put '/api/users/:id' do
  User.find(params[:id]).update(params).to_json
end

delete '/api/users/:id' do
  User.find(params[:id]).destroy
  status 204
end
```
