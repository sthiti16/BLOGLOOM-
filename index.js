const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Routes Import
const authRoute = require("./routes/auth");
const postRoute = require("./routes/posts");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes Use
app.use("/api/auth", authRoute);
app.use("/api/posts", postRoute);

// Database Connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("DB Error: ", err));

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
