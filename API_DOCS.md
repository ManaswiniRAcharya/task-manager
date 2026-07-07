# API Documentation

Base URL: `http://localhost:5000/api`

All protected routes require a header:
Authorization: Bearer <token>

---

## Auth

### Register
`POST /auth/register`

Body:
```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret123" }
```
Response `201`:
```json
{ "token": "<jwt>", "user": { "_id": "...", "name": "Jane Doe", "email": "jane@example.com" } }
```
Errors: `400` if email already registered, or validation fails.

### Login
`POST /auth/login`

Body:
```json
{ "email": "jane@example.com", "password": "secret123" }
```
Response `200`:
```json
{ "token": "<jwt>", "user": { "_id": "...", "name": "Jane Doe", "email": "jane@example.com" } }
```
Errors: `401` on invalid credentials.

---

## User

### Get Profile
`GET /user/profile` *(protected)*

Response `200`:
```json
{ "_id": "...", "name": "Jane Doe", "email": "jane@example.com" }
```

### Update Profile
`PUT /user/profile` *(protected)*

Body:
```json
{ "name": "Jane Updated" }
```
Response `200`: updated user object. `400` if email already taken by another user (when email is changed).

---

## Tasks

All task routes are *(protected)* and scoped to the logged-in user.

### List Tasks
`GET /tasks?search=<keyword>&status=<Pending|Completed>`

Both query params optional. `search` matches against title and description (case-insensitive).

Response `200`: array of task objects.

### Create Task
`POST /tasks`

Body:
```json
{ "title": "Buy groceries", "description": "milk, eggs", "status": "Pending" }
```
Response `201`: created task.

### Update Task
`PUT /tasks/:id`

Body: any subset of `{ title, description, status }`.
Response `200`: updated task. `403` if the task doesn't belong to the logged-in user. `404` if not found.

### Delete Task
`DELETE /tasks/:id`

Response `200`: `{ "message": "Task deleted" }`. `403`/`404` as above.

---

## Error Format

All errors follow:
```json
{ "message": "Human-readable error description" }
```

## Status Codes Used

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Resource created |
| 400 | Validation error / bad request |
| 401 | Missing/invalid/expired token, or bad login credentials |
| 403 | Authenticated but not authorized (not your resource) |
| 404 | Resource not found |
| 500 | Server error |

