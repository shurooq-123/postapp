import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios"


export const editPostThunk = createAsyncThunk("postsSlice/editPostThunk", async ({postId, postData}, { rejectWithValue }) => {
    try {
        console.log("http://localhost:3000/editPost/"+ postId)
        const myResult = await axios.put("https://postapp-server-xiz6.onrender.com/editPost/"+ postId, postData)
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})

export const loadPostThunk = createAsyncThunk("postsSlice/loadPostThunk", async (postId, { rejectWithValue }) => {
    try {
        const myResult = await axios.get("https://postapp-server-xiz6.onrender.com/loadPost/"+ postId)
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})


export const postByUserThunk = createAsyncThunk("postsSlice/postByUserThunk", async (email, { rejectWithValue }) => {
    try {
        const myResult = await axios.get("https://postapp-server-xiz6.onrender.com/getPosts/"+ email)
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})



export const deletePostThunk = createAsyncThunk("postsSlice/deletePostThunk", async (postId, { rejectWithValue }) => {
    try {
        const myResult = await axios.delete("https://postapp-server-xiz6.onrender.com/deletePost/"+ postId)
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})

export const likePostThunk = createAsyncThunk("postsSlice/likePostThunk", async ({postId, email}, { rejectWithValue }) => {
    try {
        const myResult = await axios.put("https://postapp-server-xiz6.onrender.com/likePost/"+ postId, {likes: email})
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})

export const sharePostThunk = createAsyncThunk("postsSlice/sharePostThunk", async (postData, { rejectWithValue }) => {
    try {
        const myResult = await axios.post("https://postapp-server-xiz6.onrender.com/addPost", postData)
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})

export const getPostsThunk = createAsyncThunk("postsSlice/getPostsThunk", async (_, { rejectWithValue }) => {
    try {
        const myResult = await axios.get("https://postapp-server-xiz6.onrender.com/allPosts")
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})

export const getActiveUsersThunk = createAsyncThunk("postsSlice/getActiveUsersThunk", async (_, { rejectWithValue }) => {
    try {
        const myResult = await axios.get("https://postapp-server-xiz6.onrender.com/activeUsers")
        return (myResult.data)

    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Error !")
    }
})



const initialState = {
    posts: [], // details from posts collection and user collection
    message: null, // message or server response message if any
    isLoading: false,
    isError: false,
    isSuccess: false,

    active: [],
    isActiveLoading: false,
    isActiveError: false,
    isActiveSuccess: false,

    postsByUser: [],

    postToEdit: null // to edit post
}

const postsSlice = createSlice(
    {
        name: "postsSlice",
        initialState,
        reducers: {},
        extraReducers:
            (builder) => {
                // Add async thunk cases here 
                builder
                    
                    // active users
                    .addCase(getActiveUsersThunk.pending, (state, action) => {
                        state.isActiveLoading = true
                        state.isActiveError = false
                        state.isActiveSuccess = false
                    })
                    .addCase(getActiveUsersThunk.fulfilled, (state, action) => {
                        state.isActiveLoading = false
                        state.isActiveSuccess = true
                        state.active = action.payload.allActiveUsers
                    })
                    .addCase(getActiveUsersThunk.rejected, (state, action) => {
                        state.isActiveLoading = false
                        state.isActiveError = true
                    })


                    // all posts
                    .addCase(getPostsThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(getPostsThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.posts = action.payload.allPosts;
                        state.message = action.payload.message;
                    })
                    .addCase(getPostsThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })


                    // add posts
                    .addCase(sharePostThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(sharePostThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.message = action.payload.message;
                    })
                    .addCase(sharePostThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })


                    // Like post
                    .addCase(likePostThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(likePostThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.message = action.payload.message;
                    })
                    .addCase(likePostThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })


                    // Delete post
                    .addCase(deletePostThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(deletePostThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.message = action.payload.message;
                    })
                    .addCase(deletePostThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })


                    // Posts by User
                    .addCase(postByUserThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(postByUserThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.postsByUser = action.payload.userPosts;
                    })
                    .addCase(postByUserThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })


                    // Load Post
                    .addCase(loadPostThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(loadPostThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.postToEdit = action.payload.postToEdit
                        state.message = action.payload.message;
                    })
                    .addCase(loadPostThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })
                    
                    
                    // Edit Posts
                    .addCase(editPostThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(editPostThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.message = action.payload.message;
                        state.postToEdit = null
                    })
                    .addCase(editPostThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })

            }
    }
)

// export const {  } = userSlice.actions
export default postsSlice.reducer
