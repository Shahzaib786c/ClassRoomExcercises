import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is Required"]
        },
        email: {
            type: String,
            required: [true, "Email required"],
            unique: true
        },
        password: {
            type: String,
            required: [true, "Password required"]
        }
    });

export default mongoose.model("User", userSchema)