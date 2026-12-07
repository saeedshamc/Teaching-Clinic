# جلسه ۸۶ — Sinatra: Routes و Params عمیق

## اهداف یادگیری
- Route patternهای پیشرفته (splat، optional، regex)
- `params` برای query، form، JSON body
- `before` filters
- `redirect` و `halt`
- Sessions و cookies
- Error handling در Sinatra
- Content types

## Route Patternهای پیشرفته

```ruby
get '/users/:id' do          # /users/123 → params[:id] = "123"
get '/files/*' do            # splat — /files/a/b/c → params[:splat] = ["a","b","c"]
get '/download/:file.:ext' do # چند parameter
get '/optional/?:format?' do # optional parameter
get %r{/custom/\d+} do       # regex route
```

## params

```ruby
# Query string
get '/search?q=ruby&page=2' do
  params[:q]      # "ruby"
  params[:page]   # "2"
end

# Form data (POST)
post '/users' do
  params[:name]   # از form
  params[:email]
end

# JSON body
post '/api/users' do
  request.body.rewind
  data = JSON.parse(request.body.read)
  # data[:name], data[:email]
end
```

## before Filters

```ruby
before do
  # برای همهٔ routeها
  @start_time = Time.now
end

before '/admin/*' do
  # فقط برای admin routes
  require_login!
end

before do
  content_type :json if request.path.start_with?('/api')
end
```

## redirect و halt

```ruby
get '/old-path' do
  redirect '/new-path'
end

redirect '/old', to: '/new'   # shortcut

get '/secure' do
  halt 401, "Unauthorized" unless logged_in?
  "Secret content"
end

halt 404
halt [401, { 'Content-Type' => 'text/plain' }, ['Not authorized']]
```

## Sessions و Cookies

```ruby
use Rack::Session::Cookie, secret: "super_secret_key_change_me"

get '/login' do
  session[:user_id] = params[:user_id]
  redirect '/dashboard'
end

get '/dashboard' do
  user_id = session[:user_id]
  halt 401 unless user_id
  "Welcome user #{user_id}"
end

get '/logout' do
  session.clear
  redirect '/'
end
```

## Error Handling

```ruby
error 404 do
  'Page not found'
end

error 500 do
  'Internal server error'
end

not_found do
  'Nothing here'
end

error StandardError do
  'Something went wrong'
end
```

## Content Types

```ruby
get '/json' do
  content_type :json
  { message: "Hello" }.to_json
end

get '/html' do
  content_type :html
  '<h1>Hello</h1>'
end

get '/csv' do
  content_type 'text/csv'
  "name,age\nAlice,30"
end
```

## Request Object

```ruby
get '/info' do
  "#{request.request_method} #{request.path_info}"
end

get '/headers' do
  request.user_agent
  request.ip
  request.content_type
end
```

## Demo

`code/main.rb` را اجرا کنید.

## پروژهٔ عملی

`project/PROJECT.md`
