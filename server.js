require("dotenv").config();
const express = require("express");
const app = require("./src/app");
const connectDb = require("./src/db/db");
const authRoute = require("./src/routes/Auth.routes");

connectDb();
app.use(express.json());

app.use("/auth", authRoute);

app.listen(3000, (req, res) => {
  console.log("Server is running on port 3000");
});
