import express from "express"
import cors from "cors"
import dotenv from "dotenv/config"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import userModel from "./models/user.js"
import postModel from "./models/post.js"

const PostITApp = new express()

PostITApp.use(express.json())
PostITApp.use(cors())


PostITApp.listen(process.env.PORT, async () => {
    try {
        //console.log("Server running at port " + process.env.PORT)
        console.log(`Server running at port ${process.env.PORT}`)
        await mongoose.connect(`mongodb+srv://${process.env.UID}:${process.env.PWD}@cluster0.uqhgnwr.mongodb.net/${process.env.DB}`)
        console.log("Database connected !")
    } catch (err) {
        console.log(err)
    }
})


PostITApp.get("/allUsers", async (req, res) => {
    try {
        const myResult = await userModel.find()
        res.send(myResult)
    } catch (err) {
        console.log(err)
    }
})


PostITApp.post("/addUser", async (req, res) => {
    try {
        const myResult = await userModel.findOne({ email: req.body.email })
        if (myResult) {
            res.send({message: "User already exist!"})
        } else {
            const encryptedPassword = await bcrypt.hash(req.body.password, 10)
            const newUser = {
                email: req.body.email,
                password: encryptedPassword,
                userName: req.body.userName,
                profilePic: req.body.profilePic
            }
            await userModel.create(newUser)
            res.send({message: "New User Added!"})
        }
    } catch (err) {
        console.log(err)
    }
})


PostITApp.put("/updateUser/:email", async (req, res) => {
    try {
        //const email = req.params.email
        const encryptedPassword = await bcrypt.hash(req.body.password, 10)
        const myResult = await userModel.findOneAndUpdate(
            {
                email: req.params.email
            },
            {
                password: encryptedPassword,
                username: req.body.username,
                profilepic: req.body.profilepic
            }
        )
        if (myResult) {
            res.send("User updated!")
        } else {
            res.send("User not found!")
        }
    } catch (err) {
        console.log(err)
    }
})


PostITApp.post("/userLogin", async (req, res) => {
    try {
        // const email = req.body.email
        //const password = req.body.password
        const myResult = await userModel.findOne({ email: req.body.email })
        if (myResult) {
            const chkPassword = await bcrypt.compare(req.body.password, myResult.password)
            if (chkPassword) {
                res.send({ currentUser: myResult, message: "Login Success !" })
            } else {
                res.send({message: "Login Failed !" })
            }
        } else {
            res.send({message:"Invalid User !"})
        }
    } catch (err) {
        console.log(err)
    }
})


PostITApp.post("/addPost", async (req, res) => {
    try {
        await postModel.create(req.body)
        res.send({message: "Post Added !"})
    } catch (err) {
        console.log(err)
    }
})


PostITApp.get("/getPosts/:user", async (req, res) => {
    try {
        const myResult = await postModel.find({email: req.params.user})
        res.send({userPosts: myResult })
    } catch (err) {
        console.log(err)
    }
})

PostITApp.get("/allPosts", async (req, res) => {
    try {
        const myResult = await postModel.aggregate(
            [
                {
                    $lookup: {
                        from: "UsersTbl",
                        localField: "email",
                        foreignField: "email",
                        as: "userData"
                    }
                },
                {
                    $project: {
                        "userData._id": 0,
                        "userData.email": 0,
                        "userData.password": 0
                    }
                },
                {
                    $sort: {
                        createdAt: -1
                    }
                }

            ]
        )
        res.send({allPosts: myResult, message: myResult.length })
    } catch (err) {
        console.log(err)
    }
})

PostITApp.get("/activeUsers", async (req, res) => {
    try{
        const myResult = await postModel.aggregate([
            {
                $group: {
                    _id: "$email"
                }
            },
            {
                $lookup: {
                    from: "UsersTbl",
                    localField: "_id",
                    foreignField: "email",
                    as: "activeUserDetails"
                }
            },
            {
                $unwind: "$activeUserDetails"
            },
            {
                $project: {
                    _id: 0,
                    email: "$_id",
                    userName: "$activeUserDetails.userName",
                    profilePic: "$activeUserDetails.profilePic",
                    createdAt: "$createdAt"
                }
            },
            {
                $sort: {
                    createdAt: -1
                }
            }
        ]);
        
        res.send({allActiveUsers: myResult});
    }catch(err){
        console.log(err)
    }
})


PostITApp.put("/likePost/:postId", async (req, res) => {
    try {
        //const postId = req.params.postId
        const myResult = await postModel.findByIdAndUpdate(
            {
                _id: req.params.postId
            },

            {
                $addToSet: { likes: req.body.likes }
            }
        )
        console.log(myResult)
        if (myResult) {
            res.send("Post Liked!")
        } else {
            res.send("Post not found!")
        }
    } catch (err) {
        console.log(err)
    }
})


PostITApp.delete("/deletePost/:postId", async (req, res) => {
    try {
        //const postId = req.params.postId
        const myResult = await postModel.findByIdAndDelete(req.params.postId)
        console.log(myResult)
        if (myResult) {
            res.send("Post Deleted!")
        } else {
            res.send("Post not found!")
        }
    } catch (err) {
        console.log(err)
    }
})


PostITApp.get("/loadPost/:postId", async (req, res) => {
    try {
        const myResult = await postModel.findById(req.params.postId)
        console.log(myResult)
        if (myResult) {
            res.send({message: "Post Loaded!", postToEdit: myResult})
        } else {
            res.send({message: "Post not found!", postToEdit: null})
        }
    } catch (err) {
        console.log(err)
    }
})


PostITApp.put("/editPost/:postId", async (req, res) => {
    try {
        //const postId = req.params.postId
        const myResult = await postModel.findByIdAndUpdate({_id: req.params.postId}, req.body)
        console.log(myResult)
        if (myResult) {
            res.send({message: "Post Deleted!"})
        } else {
            res.send({message:"Post not found!"})
        }
    } catch (err) {
        console.log(err)
    }
})


PostITApp.delete("/dp", async (req, res) => {
    try {
        await postModel.deleteMany()
        res.send("Posts Deleted !")
    } catch (err) {
        console.log(err)
    }
})


PostITApp.delete("/du", async (req, res) => {
    try {
        await userModel.deleteMany()
        res.send("Users Deleted !")
    } catch (err) {
        console.log(err)
    }
})
