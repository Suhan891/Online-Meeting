import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoute from './routes/user.route.js'
import { createServer } from "http";
import { Server } from "socket.io";

import {connectToSocket} from "./controllers/socketManager.js"
import connectDb from "./config/mongoDb.js";

const app = express();
app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(express.urlencoded({limit: "40kb", extended: true}))

app.use("/api/v1/users",userRoute);

// Create HTTP server
const server = createServer(app);

// Create socket server
const io = connectToSocket(server);

app.set("port",process.env.PORT || 8080);
// app.set("mongoose",process.env.MONGODB_URL);

app.get("/", (req, res) => {
  return res.json({"Hello": "Suhan"});
});

// START FUNCTION
const start = async () => {
  try {
    // await mongoose.connect(app.get("mongoose"));
    await connectDb();
    // console.log("Connected to MongoDB database:", mongoose.connection.db);
    server.listen(app.get("port"), () => {
      console.log(`Listening on port ${app.get("port")}`);
    });
  } catch (error) {
    console.log("Error starting server:", error);
  }
};

start();
