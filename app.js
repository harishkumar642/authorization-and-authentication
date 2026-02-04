require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.json());

app.use("/", require("./routes/userroutes"));

app.listen(3000, () =>
  console.log("Server running at http://localhost:3000")
);
