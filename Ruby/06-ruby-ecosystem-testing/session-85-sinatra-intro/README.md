# جلسه ۸۵ — Sinatra مقدمه

## اهداف یادگیری
- Sinatra چیست — وب‌فریم‌ورک سبک Ruby
- Routeها و HTTP verbs
- ERB templates
- Params و query strings
- Rack middleware
- اجرای برنامه

## Sinatra

Sinatra یک DSL برای ساخت وب‌اپلیکیشن است — بدون ساختار سنگین:

```ruby
require 'sinatra'

get '/' do
  'Hello World!'
end

get '/hello/:name' do
  "Hello, #{params[:name]}!"
end

post '/users' do
  # ساخت user جدید
  "User created"
end
```

## Routeها

```ruby
get '/users' do          # GET /users
  User.all.to_json
end

get '/users/:id' do      # GET /users/123
  User.find(params[:id]).to_json
end

post '/users' do         # POST /users
  User.create(params).to_json
end

put '/users/:id' do      # PUT /users/123
  # update
end

delete '/users/:id' do   # DELETE /users/123
  # delete
end
```

## Params

```ruby
get '/search' do
  query = params[:q]           # query string: ?q=ruby
  page = params[:page] || 1
  # ...
end

post '/users' do
  name = params[:name]         # form data یا JSON body
  email = params[:email]
  # ...
end
```

## ERB Templates

```ruby
get '/users/:id' do
  @user = User.find(params[:id])
  erb :user_show
end
```

```erb
<!-- views/user_show.erb -->
<h1><%= @user.name %></h1>
<p><%= @user.email %></p>
```

## Helpers

```ruby
helpers do
  def current_user
    @current_user ||= User.find(session[:user_id])
  end

  def require_login!
    redirect '/login' unless current_user
  end
end

get '/dashboard' do
  require_login!
  erb :dashboard
end
```

## اجرای برنامه

```bash
ruby app.rb              # روی localhost:4567
rackup                   # با config.ru
```

## Demo

`code/main.rb` را اجرا کنید — یک app کامل با چند route تست می‌شود.

## پروژهٔ عملی

`project/PROJECT.md`
