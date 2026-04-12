import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import { User } from "./model/User.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected with Mongoose!");
  } catch (error) {
    console.log("❌ DB Connection Error:", err);
  }
};

app.use(cors());
app.use(express.json());

app.post("/user", async (req, res) => {
  console.log(req.body);
  const { username, email, password } = req.body;
  console.log(username, email, password);
  try {
    const userData = {
      username: username && username,
      password: password && password,
      email: email && email,
    };
    const user = new User(userData);
    await user.save();
    res.json({
      status: true,
      message: "User Added Successfully!",
    });
  } catch (error) {
    console.log("Error: ", error);
    res.json({
      status: false,
      error: error,
      message: error.errorResponse,
    });
  }
});
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json({
      status: true,
      message: "Users Fetched Successfully!",
      data: users,
    });
  } catch (error) {
    console.log(error);
    res.json({
      status: false,
      message: "Users Not Fetched!",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is Listening on PORT: ${PORT}`);
  connectDB();
});
