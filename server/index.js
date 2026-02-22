import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from 'cors';

const app = express();
dotenv.config();
app.use(bodyParser.json());
app.use(cors());

// ✅ USER MODEL (GLOBAL)
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  address: String
});
const User = mongoose.model("User", UserSchema);

// ✅ 1. GET ALL USERS
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ 2. CREATE USER
app.post("/api/users", async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: "❌ User already exists!" 
      });
    }
    
    const user = new User(req.body);
    const savedUser = await user.save();
    
    res.status(201).json({
      success: true,
      message: "✅ User created!",
      data: savedUser
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ 3. UPDATE USER (NEW)
app.put("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "❌ User not found!" 
      });
    }
    
    res.json({
      success: true,
      message: "✅ User updated!",
      data: user
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ 4. DELETE USER (NEW)
app.delete("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "❌ User not found!" 
      });
    }
    
    res.json({
      success: true,
      message: "✅ User deleted!",
      data: user
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URL || "mongodb://localhost:27017/mern")
  .then(() => {
    console.log("✅ MongoDB connected!");
    app.listen(PORT, () => console.log(`🚀 Server: http://localhost:${PORT}`));
  })
  .catch(err => console.log("❌ DB Error:", err));
