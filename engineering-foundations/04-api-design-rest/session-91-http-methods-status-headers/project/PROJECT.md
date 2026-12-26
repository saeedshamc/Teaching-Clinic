# پروژه: Task API

## spec
یک Task API بسازید:
- `GET /tasks` — list با optional filter `?status=done`
- `POST /tasks` — create {title, description, status}
- `GET /tasks/<id>` — single
- `PATCH /tasks/<id>` — update status/title
- `DELETE /tasks/<id>` — delete
- validation + proper status codes
هر دو زبان (Flask).
