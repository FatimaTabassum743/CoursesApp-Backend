import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  try {
    await mongoose.connect(uri, {
      dbName: "lms_db"
    });
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error", error.message);
    throw error;
  }
};