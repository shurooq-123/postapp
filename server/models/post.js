import mongoose from "mongoose"

const postSchema = new mongoose.Schema(
    {
        email: {type: String, required: true},
        postTitle: {type: String, required: true},
        postMsg: {type: String, required: true},
        lat: {type: Number},
        lng: {type: Number},
        likes: {type: [String], default: []},
        edited: {type: Boolean, default: false}
    },
    {
        timestamps: {
            createdAt: true,
            updatedAt: true
        },
        versionKey: false
    }

)

const postModel = new mongoose.model("PostsTbl", postSchema, "PostsTbl")

export default postModel