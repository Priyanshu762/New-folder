const dotenv = require('dotenv');
dotenv.config();
const express = require("express");
const connectDB = require('./db/db');
const app = express();
const userRoutes = require('./routes/user.routes');
const cookieParser = require('cookie-parser');
connectDB();
app.use(express.json());
app.use(cookieParser());
app.use("/", userRoutes);

module.exports = app;
