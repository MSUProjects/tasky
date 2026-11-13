# Task Management System - Database Schema Reference

The source model declares two JPA entities. This is a logical schema view, not a physical SQL export. The application relies on Hibernate `ddl-auto=update`; no migration file or schema dump was supplied.

## `users`

| Field | Java type | Mapping |
|---|---|---|
| `id` | `Long` | Primary key, identity-generated |
| `username` | `String` | NOT NULL, UNIQUE |
| `email` | `String` | NOT NULL, UNIQUE |
| `password` | `String` | NOT NULL; BCrypt hash is stored |
| `role` | `String` | NOT NULL; application values `USER` or `ADMIN` |

## `tasks`

| Field | Java type | Mapping |
|---|---|---|
| `id` | `Integer` | Primary key, identity-generated |
| `task` | `String` | NOT NULL and `@NotEmpty` |
| `details` | `String` | Optional |
| `completed` | `Boolean` | Wrapper Boolean; no explicit NOT NULL constraint in entity |
| `taskCreatedAt` | `String` | Client sends ISO timestamp string; startup seed uses `Instant` ISO text |
| `user` | `User` | `@ManyToOne`; conventional generated join column is expected to be `user_id` |

## Relationship

`User.taskList` has `@OneToMany(mappedBy = "user", fetch = FetchType.LAZY, cascade = CascadeType.ALL)`. `Task.user` has `@ManyToOne`. One user may own zero or many tasks; each task points to one user. Both association properties are annotated `@JsonIgnore` to avoid recursive serialization.

Deleting a user through the admin controller deletes the user's tasks through the JPA cascade. The application has no independent task-history/audit table.

## Configuration

- Main profile: MySQL Connector/J, MySQL dialect, `spring.jpa.hibernate.ddl-auto=update`.
- Environment: `DB_JDBC_URL` or `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`.
- Test profile: `jdbc:h2:mem:task_management_test;DB_CLOSE_DELAY=-1;MODE=MySQL`, `ddl-auto=create-drop`.
