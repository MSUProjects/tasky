# Task Management Web Application

This is a comprehensive task management system that empowers users to efficiently organize their tasks. This full-stack application combines the robustness of Spring Boot on the backend, the responsiveness of React.js on the frontend, and the reliability of MySQL as the database.

## Features 
### User Authentication 
Users can register and log in to access the system securely.
Authentication ensures that only authorized users can perform operations.

### Task Operations 

- **Add Tasks :** Users can effortlessly add new tasks to the system.
- **View Tasks  :** A user-friendly interface displays all tasks for quick and easy reference.
- **Edit Tasks :** Users have the flexibility to modify task details as needed.
- **Delete Tasks  :** Unwanted tasks can be removed to keep the task list organized.
- **Mark as Complete :** Users can mark tasks as complete for effective progress tracking.


## Tech Stack 
**Client:** React, ViteJS, BootStrap
**Server:** Java, Spring Boot
**Database:** MySQL

## Architecture
The Task Management System follows a client-server architecture, with a backend built using Java and Spring Boot serving as the server-side application. The frontend is developed using React, providing a user-friendly interface for interacting with the system. MySQL is used as the database to store task-related data.

## Modules
- Backend: Contains the Java and Spring Boot application responsible for handling business logic and database operations.
- Frontend: Includes the React application responsible for providing a user interface for interacting with the system.
- Database: Contains the MySQL database schema and scripts for creating and managing the database.

## Project Setup

### Prerequisites

- Git
- JDK 17 or newer (JDK 17 is the project's target version)
- Node.js 18 or newer and npm
- A MySQL database. For cloud databases such as Aiven, make sure its firewall allows your IP address.

### 1. Clone the repository

```powershell
git clone <YOUR_REPOSITORY_URL>
cd Task-Management-System
```

### 2. Configure the database

Copy the template and fill in your own database values. The `.env` file is ignored by Git, so credentials are not committed.

```powershell
Copy-Item example.env .env
```

For a local MySQL database, use:

```properties
DB_URL=jdbc:mysql://localhost:3306/task_management_system_db
DB_USERNAME=root
DB_PASSWORD=your_password
```

For Aiven or another SSL-required MySQL provider, use its host, port, database, and credentials. Keep `sslMode=REQUIRED` in the JDBC URL:

```properties
DB_URL=jdbc:mysql://YOUR_HOST:YOUR_PORT/YOUR_DATABASE?sslMode=REQUIRED
DB_USERNAME=YOUR_USERNAME
DB_PASSWORD=YOUR_PASSWORD
```

The application creates or updates its tables automatically on startup, so no separate schema script is needed.

### 3. Start the backend

Open PowerShell in the repository root and run:

```powershell
$settings = Get-Content .env | Where-Object { $_ -match '^[A-Z_]+=' }
foreach ($setting in $settings) {
    $name, $value = $setting -split '=', 2
    [Environment]::SetEnvironmentVariable($name, $value, 'Process')
}
./mvnw.cmd spring-boot:run
```

The API starts at `http://localhost:8080`. On the first successful startup it creates two development accounts:

- `admin` / `admin`
- `user` / `user`

Change or remove these seed accounts before deploying the application.

### 4. Start the frontend

Open a second PowerShell window:

```powershell
cd frontend/Task-Management-System
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser. The frontend is already configured to call the backend at `http://localhost:8080`.

### Troubleshooting

- **`JAVA_HOME not found`:** install a JDK and set `JAVA_HOME` to its folder (for example, `C:\Program Files\Java\jdk-17`), then open a new terminal.
- **Database connection refused or timed out:** verify the `.env` host, port, database, username, and password; for cloud databases, also allow your current public IP in the provider's network settings.
- **Lombok-related compilation errors with newer Java releases:** this repository configures Lombok explicitly for modern JDKs. Run `./mvnw.cmd clean compile` once after pulling dependency changes.

## API Endpoints Documentation

### 1. Create Task

- **Endpoint:** `POST http://localhost:8080/api/v1/tasks/user/1`
- **Description:** Creates a new task for the specified user.
- **Request Body:**
  ```json
  {
    "task": "go to swim",
    "details": "go to swim"
  }
 - **Response Body:**
   ```json
   {
    "message": "Task Saved",
   "data": {
    "id": 1,
    "task": "go to swim",
    "details": "go to swim",
    "completed": false,
    "taskCreatedAt": "Timestamp",
    "user": {
      "userId": 1,
      "username": "sandesh",
      "email": "sandesh@gmail.com"
        }
      }
   }


### 2. Get Task by ID
- **Endpoint**: GET- `http://localhost:8080/api/v1/tasks/1`
- **Description**: Retrieves a task by its ID.
- Response Body:
```json
{
  "message": "Found task",
  "data": {
    "id": 1,
    "task": "go to swim",
    "details": "go to swim",
    "completed": false,
    "taskCreatedAt": "Timestamp",
    "user": {
      "userId": 1,
      "username": "sandesh",
      "email": "sandesh@gmail.com"
    }
  }
}


```
### 3. Get All Tasks for User
- **Endpoint**: GET- `http://localhost:8080/api/v1/tasks/user/1`
- **Description**: Retrieves all tasks for the specified user.
- Response Body:
```json

[
  {
    "id": 1,
    "task": "go to swim",
    "details": "go to swim",
    "completed": false,
    "taskCreatedAt": "Timestamp",
    "user": {
      "userId": 1,
      "username": "sandesh",
      "email": "sandesh@gmail.com"
    }
  },
  {
    "id": 2,
    "task": "play cricket",
    "details": "play cricket",
    "completed": true,
    "taskCreatedAt": "Timestamp",
    "user": {
      "userId": 1,
      "username": "sandesh",
      "email": "sandesh@gmail.com"
    }
  }
]

```
### 4. Update Task
- **Endpoint**: PUT- `http://localhost:8080/api/v1/tasks/1`
- **Description**: Updates the details of a task.
- Request Body:
```json

{
  "task": "go to swim in the afternoon",
  "details": "go to swim in the afternoon"
}
```
- Response Body:
```json

{
  "message": "Task updated!",
  "data": {
    "id": 1,
    "task": "go to swim in the afternoon",
    "details": "go to swim in the afternoon",
    "completed": false,
    "taskCreatedAt": "Timestamp",
    "user": {
      "userId": 1,
      "username": "sandesh",
      "email": "sandesh@gmail.com"
    }
  }
}

```

### 5. Delete Task
- **Endpoint**: DELETE- `http://localhost:8080/api/v1/tasks/1`
- **Description**: Deletes a task by its ID.
- Response Body:
```json

{
  "message": "Task deleted successfully"
}

```
---------------------------------------------------------------------------------------
## video
https://github.com/sandesh300/Task-Management-System/assets/92014891/f699a9a7-2f60-442c-8061-a076ad9dbfdb

## MySQL Database Snapshot -
### Task 
![image](https://github.com/sandesh300/Task-Management-System/assets/92014891/1aa8dfb3-2ece-4fef-b8f1-4ae84c543a25)

### User
![image](https://github.com/sandesh300/Task-Management-System/assets/92014891/204a45c1-f436-4ac5-a6f4-3573b2121a5a)
