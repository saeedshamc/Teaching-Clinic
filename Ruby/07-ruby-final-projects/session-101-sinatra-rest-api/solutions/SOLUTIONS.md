# پاسخ تمرین‌های جلسه ۱۰۱

## آسان

### ۱
```ruby
get "/items/:id/comments" do
  item = Store.items[params[:id]]
  halt 404 unless item
  comments = Store.comments[params[:id]] || []
  { comments: comments }.to_json
end
```

### ۲
```ruby
post "/items/:id/comments" do
  item = Store.items[params[:id]]
  halt 404 unless item
  data = JSON.parse(request.body.read)
  comment = { id: SecureRandom.uuid, body: data["body"], created_at: Time.now.iso8601 }
  Store.comments[params[:id]] ||= []
  Store.comments[params[:id]] << comment
  status 201
  comment.to_json
end
```

## متوسط

### ۳
```ruby
get "/items" do
  page = params[:page]&.to_i || 1
  per_page = params[:per_page]&.to_i || 10
  items = Store.items.values
  paginated = items.each_slice(per_page).to_a[page - 1] || []
  { items: paginated, page: page, per_page: per_page, total: items.length }.to_json
end
```

### ۴
```ruby
get "/items" do
  q = params[:q]&.downcase
  items = Store.items.values
  items = items.select { |i| i["name"].downcase.include?(q) } if q
  { items: items }.to_json
end
```

## سخت

### ۵
```ruby
before do
  api_key = request.env["HTTP_X_API_KEY"]
  halt 401, { error: "Unauthorized" }.to_json unless api_key == ENV["API_KEY"]
end
```

### ۶
```ruby
RATE_LIMITS = Hash.new { |h, k| h[k] = [] }

before do
  ip = request.ip
  now = Time.now
  RATE_LIMITS[ip].reject! { |t| now - t > 60 }
  halt 429, { error: "Rate limit exceeded" }.to_json if RATE_LIMITS[ip].length >= 100
  RATE_LIMITS[ip] << now
end
```
