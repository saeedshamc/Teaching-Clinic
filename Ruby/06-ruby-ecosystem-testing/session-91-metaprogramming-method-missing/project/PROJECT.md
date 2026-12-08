# پروژه جلسه ۹۱ — Dynamic API Client با method_missing

## صورت مسئله
یک `ApiClient` class بسازید که:

1. `method_missing` برای هندل کردن `get_*`، `post_*`، `put_*`، `delete_*` متدها
2. هر متد را به یک HTTP request واقعی تبدیل کند (با `net/http`)
3. `respond_to_missing?` برای `respond_to?` کار کند
4. response را parse کند (JSON) و result را برگرداند
5. error handling داشته باشد (404، 500، network error)

## مثال استفاده
```ruby
client = ApiClient.new("https://jsonplaceholder.typicode.com")
users = client.get_users       # GET /users
user = client.get_user(1)      # GET /users/1
post = client.post_posts({ title: "Test", body: "Body", userId: 1 })
```

##rubric ارزیابی
- [ ] `get_users` → `GET /users`
- [ ] `get_user(1)` → `GET /users/1`
- [ ] `post_posts({...})` → `POST /posts`
- [ ] `respond_to?(:get_users)` → true
- [ ] `respond_to?(:delete_users)` → true
- [ ] Error handling برای 404
- [ ] JSON parsing
