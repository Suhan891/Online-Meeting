// config/mongoDb.js
import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const uri = process.env.MONGODB_URL;
    if (!uri) throw new Error("MONGODB_URL is not defined in .env");

    const dbmongoose = await mongoose.connect(uri); // <-- FIXED (no options)

    console.log("Mongoose connection successful on:", dbmongoose.connection.host);
    // return dbmongoose;
  } catch (error) {
    console.log("Connection error:", error);
    throw error;
  }
};

export default connectDb;
