import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email : { type: String, required:true},
        password : { type: String, required:true},
        userName : { type: String, required:true},
        profilePic : { type: String, default: "https://cdn-icons-png.flaticon.com/512/6596/6596121.png"}
    },
    {
        versionKey: false
    }
)

const userModel = new mongoose.model("UsersTbl", userSchema, "UsersTbl")

export default userModel