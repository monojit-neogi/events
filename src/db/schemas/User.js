import mongoose from "mongoose";
const { Schema } = mongoose;
import bcrypt from "bcrypt";

const UserSchema = new Schema({
  Id: {
    type: String,
    unique: true,
    required: true,
  },
  UserName: {
    type: String,
    required: true,
  },
  Email: {
    type: String,
    unique: true,
    required: true,
  },
  Password: {
    type: String,
    required: true,
  },
  Role: {
    type: String,
    required: true,
    default: "member",
  },
});

UserSchema.pre("save", async function (next) {
  if (!this.isModified("Password")) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.Password = await bcrypt.hash(this.Password, salt);
    next();
  } catch (error) {
    throw error;
  }
});
UserSchema.methods.comparePassword = async function (Password) {
  try {
    return await bcrypt.compare(Password, this.Password);
  } catch (error) {
    throw error;
  }
};

export default mongoose.models.User || mongoose.model("User", UserSchema);
