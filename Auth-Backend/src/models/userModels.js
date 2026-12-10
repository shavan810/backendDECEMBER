import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  user: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String || Number,
    required: true,
  },
});

export default mongoose.model("user",userSchema);