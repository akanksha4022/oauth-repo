import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  providerId: { type: String, required: true },
  provider: { type: String, required: true },
  displayName: { type: String, required: true }, // ✅ renamed from "name"
  email: { type: String },
  profilePhoto: { type: String },
});

export default mongoose.model("User", userSchema);
