import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  providerId: String,
  provider: String,
  name: String,
  email: String,
  profilePhoto: String,
});

export default mongoose.model("User", userSchema);
