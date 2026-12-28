
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to DayTrack API!");
});

// Task routes
app.use("/api/tasks", taskRoutes);
app.use(errorMiddleware);
// Start server after MongoDB connection
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`DayTrack server running on port ${PORT}`);
    });
};

startServer();
