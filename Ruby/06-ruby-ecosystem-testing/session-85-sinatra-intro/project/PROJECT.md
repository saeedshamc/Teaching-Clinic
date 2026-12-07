# پروژهٔ جلسه ۸۵ — Task Management API با Sinatra

یک RESTful API برای Task Management بسازید:
- `GET /tasks` — لیست همهٔ tasks
- `GET /tasks/:id` — جزئیات یک task
- `POST /tasks` — ساخت task جدید
- `PUT /tasks/:id` — update task
- `DELETE /tasks/:id` — حذف task
- `GET /tasks?status=pending` — فیلتر بر اساس status
- JSON responses
- Error handling (404، validation)
- In-memory storage (فعلاً بدون database)

## تحویل
- `project/solution/` با app.rb و تست با Rack::MockRequest
