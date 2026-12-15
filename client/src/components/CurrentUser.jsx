// import {user} from "./dummy.jsx"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { postByUserThunk } from "../features/postSlice"

export default function CurrentUser(){

    const dispatch = useDispatch()
    const currentUser = useSelector((state) => state.user.currentUser)
    const currentUserPosts = useSelector((state) => state.post.postsByUser)
    
    useEffect(() => {
        dispatch(postByUserThunk(currentUser.email))
    }, [dispatch])

    return(
        <>
            <div className="p-3 current-user-box">
                <h6 className="text-center box-topic">WELCOME</h6>
                <p className=" text-center"><img src={currentUser.profilePic} className="img rounded-circle" style={{height: "150px", width: "150px"}} /></p>
                <h6 className="text-center">{currentUser.userName.toUpperCase()}</h6>
                <hr />
                <p className="text-center post-text-small">Total Posts - {currentUserPosts.length}</p>
            </div>
        </>
    )
}