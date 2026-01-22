const express = require("express");
const cors = require("cors");

const app = express();

// 🔹 Middlewares
app.use(cors());
app.use(express.json());

// 🔹 Auth Routes (Login / Register)
app.use("/api/auth", require("./routes/authRoutes"));

// 🔹 Form Routes
app.use("/api/forms", require("./routes/formRoutes"));

// 🔹 Response Routes
app.use("/api/responses", require("./routes/responseRoutes"));

// 🔹 Default route (optional – health check)
app.get("/", (req, res) => {
  res.send("API is running...");
});

module.exports = app;
