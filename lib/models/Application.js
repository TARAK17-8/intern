import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  email: String,
  college: String,
  graduation: String,
  branch: String,
  year: String,
  location: String,
  pincode: String,
  skills: String,
  linkedin: String,
  github: String,
  internship: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Application ||
  mongoose.model("Application", ApplicationSchema);
