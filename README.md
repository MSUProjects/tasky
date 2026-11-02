# Task Management System

A full-stack task management application with user registration, HTTP Basic authentication, personal task boards, task history, and an administrator user-management view.

## Tech stack

- **Backend:** Java 17, Spring Boot 3.2, Spring Security, Spring Data JPA
- **Frontend:** React 18, Vite, React Router, Axios, Bootstrap
- **Database:** MySQL

## Features

- Create an account and sign in securely
- Create, view, update, and delete personal tasks
- Mark tasks as completed or return them to pending
- Browse completed-task history and individual task details
- Administrator-only user listing and deletion
- Light/dark theme support in the client

## Project structure

```text
.
├── src/                                # Spring Boot API
├── frontend/Task-Management-System/    # React + Vite client
├── example.env                         # Database configuration template
├── run.ps1                             # Backend startup helper
└── pom.xml
```

## Prerequisites

- JDK 17 or later
- Node.js 18 or later with npm
- MySQL 8 or a compatible managed MySQL service

## Getting started

### 1. Clone the repository

```powershell
git clone <YOUR_REPOSITORY_URL>
cd Task-Management-System
```

### 2. Configure MySQL

Create a database, then copy the environment template:

```powershell
Copy-Item example.env .env
```

Edit `.env` with your connection details. For local MySQL:

```properties
DB_JDBC_URL=jdbc:mysql://localhost:3306/task_management_system_db
DB_USERNAME=root
DB_PASSWORD=your_password
```

For an SSL-required managed database, include the provider host, port, database, and `sslMode=REQUIRED`:

```properties
DB_JDBC_URL=jdbc:mysql://YOUR_HOST:YOUR_PORT/YOUR_DATABASE?sslMode=REQUIRED
DB_USERNAME=YOUR_USERNAME
DB_PASSWORD=YOUR_PASSWORD
```

The application uses `spring.jpa.hibernate.ddl-auto=update`, so tables are created or updated when the backend starts.

### 3. Start the backend

From the repository root, load `.env` into the current PowerShell session and start Spring Boot:

```powershell
.\run.ps1
```

Alternatively, run the commands manually:

```powershell
$settings = Get-Content .env | Where-Object { $_ -match '^[A-Z_]+=' }
foreach ($setting in $settings) {
    $name, $value = $setting -split '=', 2
    [Environment]::SetEnvironmentVariable($name, $value, 'Process')
}
.\mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8080`.

On an empty database, two development accounts are created:

| Role | Username | Password |
| --- | --- | --- |
| Administrator | `admin` | `admin` |
| User | `user` | `user` |

Change or remove these accounts before deploying.

### 4. Start the frontend

Open a second PowerShell window:

```powershell
cd frontend/Task-Management-System
npm ci
npm run dev
```

Open `http://localhost:3000`. The client is configured to call the backend at `http://localhost:8080`.

## API overview

Task endpoints require HTTP Basic authentication for a user with the `USER` authority. Admin endpoints require the `ADMIN` authority. Requests use `Authorization: Basic <base64(username:password)>`.

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a user |
| `POST` | `/api/auth/login` | Validate credentials and return the user ID, username, and role |

Register request:

```json
{
  "username": "jane",
  "email": "jane@example.com",
  "password": "secure-password"
}
```

Login request:

```json
{
  "username": "jane",
  "password": "secure-password"
}
```

### Tasks

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/v1/tasks/user/{userId}` | Create a task |
| `GET` | `/api/v1/tasks/user/{userId}` | List a user's tasks |
| `GET` | `/api/v1/tasks/{taskId}` | Get one task |
| `PUT` | `/api/v1/tasks/{taskId}` | Update a task |
| `DELETE` | `/api/v1/tasks/{taskId}` | Delete a task |
| `PATCH` | `/api/v1/tasks/{taskId}/task-done` | Mark a task complete |
| `PATCH` | `/api/v1/tasks/{taskId}/task-pending` | Mark a task pending |

Create or update task body:

```json
{
  "task": "Prepare project demo",
  "details": "Complete slides and rehearse"
}
```

### Administration

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/admin/users` | List users |
| `DELETE` | `/api/admin/users/{userId}` | Delete a user (an administrator cannot delete their own account) |

## Scripts

Backend:

```powershell
.\mvnw.cmd test
.\mvnw.cmd clean compile
```

Frontend (from `frontend/Task-Management-System`):

```powershell
npm run lint
npm run build
```

## Troubleshooting

- **Database connection fails:** Verify `DB_JDBC_URL`, `DB_USERNAME`, and `DB_PASSWORD`; for managed databases, ensure your IP is allowed by the provider.
- **`JAVA_HOME` is not found:** Install JDK 17+ and set `JAVA_HOME` to its installation directory, then open a new terminal.
- **Frontend cannot reach the API:** Ensure the backend is running on port `8080` and the frontend is running on port `3000`.
- **Lombok compilation errors:** Run `.\mvnw.cmd clean compile` after dependency changes and ensure your IDE has Lombok support enabled.
