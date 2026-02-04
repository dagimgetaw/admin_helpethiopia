import mongoose from "mongoose";
import { DB_URL } from "../config/env.js";

const ConnectDB = async () => {
  try {
    if (!DB_URL) {
      throw new Error("DB_URL is not defined in environment variables");
    }
    await mongoose.connect(DB_URL);
    console.log("Successfully connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default ConnectDB;
