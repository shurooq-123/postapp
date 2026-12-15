import { FaTrashAlt, FaEdit, FaRegThumbsUp, FaRedoAlt, FaLock, FaBullhorn } from "react-icons/fa"
// import { txt, posts, user } from "./dummy.jsx"
import { Badge } from "reactstrap"
import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getPostsThunk, likePostThunk, getActiveUsersThunk, deletePostThunk, postByUserThunk, loadPostThunk } from "../features/postSlice.jsx"
import moment from "moment"
import EditPost from "./EditPost.jsx"


export default function Posts() {

    const [editPostModal, setEditPostModal] = useState(false)
    const [selectedPostId, setSelectedPostId] = useState(null)

    const dispatch = useDispatch()
    const allPosts = useSelector((state) => state.post.posts)
    const currentUser = useSelector((state) => state.user.currentUser)



    const toggleEditPostModal = (postId) => {
        setEditPostModal(!editPostModal)
    }

    useEffect(() => {
        dispatch(getPostsThunk())
    }, [dispatch])

    const handleLikePost = async (postId) => {
        try {
            await dispatch(likePostThunk({ postId, email: currentUser.email }))
            await dispatch(getPostsThunk())
            await dispatch(getActiveUsersThunk())
            await dispatch(postByUserThunk(currentUser.email))
        } catch (err) {
            console.log(err)
        }
    }

    const handleDeletePost = async (postId) => {
        try {
            // alert("open model")
            await dispatch(deletePostThunk(postId))
            await dispatch(getPostsThunk())
            await dispatch(getActiveUsersThunk())
            await dispatch(postByUserThunk(currentUser.email))
        } catch (err) {
            console.log(err)
        }
    }


    const handleLoadPost = async (postId) => {
        try {

            const result = await dispatch(loadPostThunk(postId))
            if (loadPostThunk.fulfilled.match(result)) {
                setSelectedPostId(postId);
                setEditPostModal(true);
            } else {
                console.log("Unable to load post:", result.payload);
            }
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <>
            {
                (allPosts.length == 0) ?
                    <>
                        <div className="p-3 post-box">
                            <p className="active-user-name text-center">No Posts !</p>
                        </div>
                        {/* <div className="p-3 post-box">
                            <p className="active-user-name text-center">{txt}</p>
                        </div>
                        <div className="p-3 post-box">
                            <p className="active-user-name text-center">{txt}</p>
                        </div> */}
                    </>
                    :

                    allPosts.map((post) => {
                        return (
                            <>
                                <div className="p-3 post-box">
                                    <p className="p-1 text-start box-topic" style={{ fontWeight: "bolder" }}>
                                        {post.postTitle}
                                        {
                                            (post.edited) &&
                                            // <span className="text-white" style={{marginLeft: "10px"}}><FaRedoAlt /></span>
                                            <Badge color="primary" style={{ marginLeft: "10px" }}>Edited</Badge>
                                        }

                                    </p>
                                    <hr />
                                    <div className="row">
                                        <div className="col-8">
                                            <p className="post-text">{post.postMsg}</p>
                                        </div>
                                        <div className="col-4">
                                            {post.lat != null && post.lng != null &&
                                                <div className="map-container">
                                                    <iframe
                                                        src={`https://maps.google.com/maps?q=${post.lat},${post.lng}&z=15&output=embed`}
                                                        width="250"
                                                        height="150"
                                                        style={{ border: 0 }}
                                                        loading="lazy"
                                                    />
                                                </div>
                                            }
                                        </div>
                                    </div>
                                    <hr />
                                    <div className="row d-flex align-items-center">
                                        <div className="col-4 d-flex justify-content-start">
                                            <img className="img rounded-circle" src={post.userData[0].profilePic} style={{ height: "25px", width: "25px", marginRight: "10px" }} />
                                            <p className="post-text-small">{post.userData[0].userName.toUpperCase()}</p>
                                        </div>
                                        <div className="col d-flex justify-content-start">
                                            <p className="post-text-small">{moment(post.createdAt).local().fromNow()}</p>
                                        </div>
                                        <div className="col d-flex justify-content-start">
                                            <p className="post-text-small">Likes: {post.likes.length}</p>
                                        </div>
                                        <div className="col-2 d-flex justify-content-end" style={{ marginTop: "-15px" }}>
                                            {
                                                (currentUser.email == post.email) ?
                                                    <>
                                                        <button className="btn post-btn" onClick={() => handleLoadPost(post._id)}><span className="text-warning"><FaEdit /></span></button>

                                                        <button className="btn post-btn" onClick={() => handleDeletePost(post._id)}><span className="text-danger"><FaTrashAlt /></span></button>
                                                    </>
                                                    :
                                                    <button className="btn post-btn" onClick={() => handleLikePost(post._id)}><span className="text-info"><FaRegThumbsUp /></span></button>
                                            }
                                        </div>
                                    </div>
                                </div>
                            </>
                        )
                    })
            }

            <EditPost
                isOpen={editPostModal}
                toggle={() => setEditPostModal(false)}
                postId={selectedPostId}
            />

        </>
    )
}