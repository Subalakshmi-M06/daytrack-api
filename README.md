# DayTrack – Task Management REST API

## Project Overview

DayTrack is a RESTful Task Management API developed using Node.js, Express.js, MongoDB, and Mongoose.

It provides APIs to create, retrieve, update, delete, filter, search, and sort tasks efficiently.

## Live Deployment

**Base URL:** https://daytrack-api.vercel.app

**API Endpoint:** https://daytrack-api.vercel.app/api/tasks

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- Vercel
- Git & GitHub

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling
- MongoDB Atlas database integration
- Cloud deployment using Vercel

## Project Structure

```text
daytrack/
├── api/
│   └── index.js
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
├── app.js
├── server.js
├── vercel.json
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Subalakshmi-M06/daytrack-api.git
```

2. Navigate to the project directory:

```bash
cd daytrack
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure your MongoDB connection:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

5. Start the development server:

```bash
npm run dev
```

Server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

## Query Parameters

- `status` – Filter tasks by status.
- `priority` – Filter tasks by priority.
- `search` – Search tasks by title.
- `sort=oldest` – Sort oldest tasks first.
- `sort=dueDate` – Sort tasks by due date.

## Task Status

- Pending
- In Progress
- Completed

## Task Priority

- Low
- Medium
- High

## Testing

All CRUD operations were tested successfully using Postman against the deployed API.

Tested operations:

- POST – Create Task
- GET – Retrieve Tasks
- PATCH – Update Task
- DELETE – Delete Task

## Deployment

The application is deployed using Vercel and connected to MongoDB Atlas.

## Author

**Subalakshmi**

GitHub: https://github.com/Subalakshmi-M06
