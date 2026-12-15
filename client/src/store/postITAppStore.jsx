import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userSlice.jsx"
import postsReducer from "../features/postSlice.jsx"

const postITAppStore = configureStore(
    {
        reducer : {
            user : userReducer,
            post : postsReducer
        }
    }
)

export default postITAppStore