# Project Analysis Notes

## Snapshot
- Project root: `Task-Management-System`
- Workspace export generated: 2026-11-12 (timestamp in export header)
- Source evidence: backend Java source, frontend JSX/CSS, Maven/npm manifests, README, configuration, PowerShell scripts, backend logs.
- `loginPage.jpg` metadata exists but its binary content was omitted from the export.
- No runtime UI screenshots or database schema dump were supplied.

## Active React route graph
- `/` -> `LandingPage`
- `/create-account` -> `AuthPage` in register mode
- `/login` -> `AuthPage` in login mode
- `/tasks` -> `TaskBoard`
- `/history` -> `TaskBoard` with `completedView=true`
- `/add-task` -> `TaskEditor`
- `/update-task/:id` -> `TaskEditor`
- `/task-details/:id` -> `TaskDetail`
- `/admin/users` -> `AdminUsers`

## Current server-side authority model
- `/api/auth/**`: permit all
- `/api/v1/tasks/**`: requires authority `USER`
- `/api/admin/**`: requires authority `ADMIN`
- Other requests: authenticated
- Stateless HTTP Basic, BCrypt password encoding.

## Important interpretation notes
- `/history` is a filtered view of current completed tasks; there is no immutable task-event history.
- Task ownership is checked in TaskServiceImpl.
- User deletion cascades to tasks through `CascadeType.ALL`.
- ResourceNotFoundException is annotated 404 but GlobalExceptionHandler returns 400 for caught instances.
- The registration controller's `@ResponseStatus(CREATED)` and `ResponseEntity.ok(...)` disagree.
- Frontend validates email format and password length, but backend DTO annotations only require non-empty fields.
- Basic credentials are stored as a Base64 header string in localStorage (encoding, not encryption).
- Only one automated context-load test is present.
- Historical backend log shows a successful MySQL connection and Spring Boot start on 2026-10-19; it is not a current end-to-end test.
