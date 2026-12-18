# Task Management System - API Reference

Base URL (local): `http://localhost:8080`

Protected endpoints use HTTP Basic authentication. The client sends `Authorization: Basic <base64(username:password)>`. Task endpoints require `USER`; admin endpoints require `ADMIN`; `/api/auth/**` is public.

## Authentication

| Method | Path | Body | Result |
|---|---|---|---|
| POST | `/api/auth/register` | `{ "username": "jane", "email": "jane@example.com", "password": "secure-password" }` | `AuthResponse` (`id`, `username`, `role`) |
| POST | `/api/auth/login` | `{ "username": "jane", "password": "secure-password" }` | `AuthResponse` or 401 |

## Tasks (USER authority)

| Method | Path | Description | Response |
|---|---|---|---|
| POST | `/api/v1/tasks/user/{id}` | Create task for authenticated user | 201 + `ApiResponse` |
| GET | `/api/v1/tasks/user/{id}` | List tasks for that user | `Task[]` |
| GET | `/api/v1/tasks/{taskId}` | Read one owned task | `ApiResponse` |
| PUT | `/api/v1/tasks/{id}` | Update title, details, completed | `ApiResponse` |
| DELETE | `/api/v1/tasks/{id}` | Delete owned task | 200 + `Task deleted successfully` |
| PATCH | `/api/v1/tasks/{id}/task-done` | Set `completed=true` | `ApiResponse` |
| PATCH | `/api/v1/tasks/{id}/task-pending` | Set `completed=false` | `ApiResponse` |

The `Task` payload fields are `id`, `task`, `details`, `completed`, `taskCreatedAt`; the owner reference is hidden from JSON. Create/update bodies in the active frontend include `task`, `details`, `completed`, and `taskCreatedAt`.

## Administration (ADMIN authority)

| Method | Path | Description | Response |
|---|---|---|---|
| GET | `/api/admin/users` | List users as `UserSummary` (`id`, `username`, `email`, `role`) | `UserSummary[]` |
| DELETE | `/api/admin/users/{userId}` | Delete another user and cascaded tasks | 204 No Content; self-delete returns 400 |

## Error/validation notes

- Empty required DTO/entity fields are handled by Bean Validation and returned as 400 by `GlobalExceptionHandler`.
- Duplicate username/email: 400.
- Invalid login: 401.
- Task ownership mismatch: 403.
- ResourceNotFoundException is annotated 404 but the global handler explicitly returns 400; fix this inconsistency.
- `AuthController.register` has `@ResponseStatus(CREATED)` but returns `ResponseEntity.ok`; confirm the intended status with an integration test.
