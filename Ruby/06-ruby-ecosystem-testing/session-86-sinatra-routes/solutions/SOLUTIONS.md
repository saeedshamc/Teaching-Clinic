# پاسخ تمرین‌های جلسه ۸۶

## آسان
```ruby
get '/files/*' do
  path = params[:splat].join('/')
  "File: #{path}"
end

get '/search' do
  "Q: #{params[:q]}, Page: #{params[:page]}"
end
```

## متوسط
```ruby
before '/admin/*' do
  halt 401 unless session[:admin]
end

post '/api/data' do
  data = JSON.parse(request.body.read)
  # process data
end
```

### ۵. halt/redirect
```ruby
get '/old' do
  redirect '/new'
end

get '/secure' do
  halt 403, "Forbidden" unless authorized?
end
```

## سخت
```ruby
use Rack::Session::Cookie, secret: "secret_key_here"

post '/login' do
  user = User.find_by(email: params[:email])
  if user&.authenticate(params[:password])
    session[:user_id] = user.id
    redirect '/dashboard'
  else
    halt 401, "Invalid credentials"
  end
end

get '/logout' do
  session.clear
  redirect '/'
end
```

### ۷. Error pages
```ruby
error 404 do
  erb :not_found
end

error 500 do
  erb :error
end
```

### ۸. Content negotiation
```ruby
get '/users/:id' do
  user = User.find(params[:id])
  if request.accept.include?('application/json')
    content_type :json
    user.to_json
  else
    erb :user_show
  end
end
```
