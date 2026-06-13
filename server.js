const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");


app.use("/auth", authRoutes);
app.use("/message", messageRoutes);
app.get("/", (req, res) => {
  res.send("Backend working 🚀");
});

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});