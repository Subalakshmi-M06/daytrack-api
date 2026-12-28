const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to DayTrack API!");
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Error handling
app.use(errorMiddleware);

module.exports = app;