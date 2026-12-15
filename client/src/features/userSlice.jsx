import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const loginThunk = createAsyncThunk("userSlice/loginThunk", async (userData, { rejectWithValue }) => {
    try {
        const myResult = await axios.post("https://postapp-server-xiz6.onrender.com/", userData);
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Invalid Credentials")
    }
})


export const registerThunk = createAsyncThunk("userSlice/registerThunk", async (userData, { rejectWithValue }) => {
    try {
        const myResult = await axios.post("https://postapp-server-xiz6.onrender.com/addUser", userData);
        return (myResult.data)
    }
    catch (error) {
        return rejectWithValue(error.response?.data?.message || "Registeration Error")
    }
})

const initialState = {
    // currentUser: {
    //     email: "mohammed.mushtaq@utas.edu.om",
    //     userName: "Mohammed Mushtaq Ahamed",
    //     profilepic: "https://cdn-icons-png.flaticon.com/512/6596/6596121.png"
    // },
    currentUser: {}, // current user details from the collection
    message: null, // message or server response message if any
    isLoading: false,
    isError: false,
    isSuccess: false
}

const userSlice = createSlice(
    {
        name: "userSlice",
        initialState,
        reducers: {
            logout: (state) => {
                state.currentUser = {}
                state.message = null
                state.isLoading = false
                state.isError = false
                state.isSuccess = false
            }
        },
        extraReducers:
            (builder) => {
                // for Login
                builder
                    .addCase(loginThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(loginThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.currentUser = action.payload.currentUser;
                        state.message = action.payload.message;
                        (state.message == "Login Success !") ? state.isError = false : state.isError = true
                    })
                    .addCase(loginThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })

                    // for Register
                    .addCase(registerThunk.pending, (state, action) => {
                        state.isLoading = true;
                    })
                    .addCase(registerThunk.fulfilled, (state, action) => {
                        state.isLoading = false;
                        state.isSuccess = true;
                        state.message = action.payload.message;
                    })
                    .addCase(registerThunk.rejected, (state, action) => {
                        state.isLoading = false;
                        state.isError = true;
                    })

                    // active users

            }

    }
)

export const { logout } = userSlice.actions
export default userSlice.reducer
