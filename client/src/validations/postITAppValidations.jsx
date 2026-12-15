import * as yup from "yup"

export const loginValidationSchema = yup.object({
    email: yup.string()
        .email("Enter a valid email address")
        .required("Login ID is required"),

    password: yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required")
})


export const registerValidationSchema = yup.object({
    email: yup.string()
        .email("Enter a valid email address")
        .required("Login ID is required"),

    password: yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),

    confPassword: yup.string()
        .oneOf([yup.ref("password")], "Passwords do not match")
        .required("Confirm Password is required"),

    userName: yup.string()
        .min(6, "User Name must be at least 6 characters")
        .required("User Name is required"),
    
    profilePic: yup.string()
        .url("Please enter a valid URL")
        .required("Profile Picture URL is required")
})



export const postValidationSchema = yup.object({

    postTitle: yup.string()
        .trim()
        .required("Post title is required")
        .min(3, "Minimum 3 characters required"),

    postMsg: yup.string()
        .trim()
        .required("Post message is required")
        .min(10, "Minimum 10 characters required"),
})