const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// Step 5: Using Environment Variables
const mongoUri = process.env.MONGO_URI || "mongodb://mongo:27017/task_db";

// Connect to MongoDB
mongoose
  .connect(mongoUri)
  .then(() => console.log("Successfully connected to MongoDB!"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Basic route to verify in browser
app.get("/", (req, res) => {
  res.send(`
    <html>
      <body style="font-family: sans-serif; text-align: center; padding-top: 50px;">
        <h1 style="color: #2ecc71;">Docker Task OK hehe</h1>
        <p>Mongo Db part OK</p>
        <p><strong>Status:</strong> ok</p>
      </body>
    </html>
  `);
});

// IMPORTANT: Listen on 0.0.0.0 for Docker
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
