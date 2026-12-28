# DayTrack – Task Management REST API

## Project Overview
DayTrack is a RESTful Task Management API built using Node.js, Express.js, and MongoDB. It allows users to create, view, update, delete, filter, search, and sort tasks.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Features
- Create a new task
- Get all tasks
- Get a single task by ID
- Update an existing task
- Delete a task
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling

## Project Structure
```text
daytrack/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   └── errorMiddleware.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `.env.example` as a reference.
4. Add your MongoDB connection string to `.env`.
5. Start the development server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/tasks/stats` | Get task statistics |

## Query Parameters

- `status` – Filter by task status.
- `priority` – Filter by task priority.
- `search` – Search by title.
- `sort=oldest` – Sort oldest first.
- `sort=dueDate` – Sort by due date.

## Task Status
- Pending
- In Progress
- Completed

## Task Priority
- Low
- Medium
- High

## Testing
API endpoints are tested using Postman.

## Author
DayTrack Project