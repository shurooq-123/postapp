// import { au } from "./dummy.jsx"
import { useDispatch, useSelector } from "react-redux"
import { getActiveUsersThunk } from "../features/postSlice.jsx"
import { useEffect } from "react"

export default function ActiveUsers() {
    const dispatch = useDispatch()
    const allActiveUsers = useSelector((state) => state.post.active)

    useEffect(() => {
        dispatch(getActiveUsersThunk())
    }, [dispatch])
    
    return (
        <>
            <div className="p-3 active-user-box">
                <h6 className="text-center box-topic">ACTIVE USERS</h6>

                {
                    (allActiveUsers.length == 0) ?
                        <>
                            <hr />
                            <p className="active-user-name text-center">No Active users !</p>
                        </>
                        :
                        allActiveUsers.map((item) => {
                            return (
                                <>
                                    <hr />
                                    <div className="row p-0" style={{ marginTop: "-15px", marginBottom: "-15px" }}>
                                        <div className="col-2 d-flex align-items-center">
                                            <img src={item.profilePic} className="img-thumbnail" style={{ height: "40px", width: "40px" }} />
                                        </div>
                                        <div className="col" style={{ marginLeft: "-15px" }}>
                                            <p className="active-user-name text-start" style={{ marginTop: "15px", fontWeight: "bold" }}>{item.userName}</p>
                                            <p className="active-user-email text-start" style={{ marginTop: "-15px" }}>{item.email}</p>
                                        </div>
                                    </div>
                                </>
                            )
                        })
                }
            </div>
        </>
    )
}