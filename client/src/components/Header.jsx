import { useState } from "react"
import { FaSignOutAlt, FaUserEdit , FaShareAlt, FaCommentDots   } from "react-icons/fa"
import { Button, Modal, ModalBody, ModalHeader } from "reactstrap"
import SharePost from "./SharePost"
import Logo from "./Logo"
import { logout } from "../features/userSlice.jsx"
import { useDispatch, useSelector } from "react-redux"


export default function Header() {
    const [sharePostModal, setSharePostModal] = useState(false)

    const toggleSharePostModal = () => {
        setSharePostModal(!sharePostModal)
    }

    const dispatch = useDispatch()
    const currentUser = useSelector((state) => state.user.currentUser)
    const handleLogout = () => {
        dispatch(logout())
    }

    return (
        <>
            <div className="header d-flex justify-content-center align-items-center">
                <div className="row container-fluid">
                    <div className="col-6 d-flex justify-content-start">
                        <Logo />
                    </div>
                    <div className="col-6 d-flex justify-content-end align-items-center">
                        <div className="p-2">
                            <button className="circle-btn btn-gold">
                                <FaUserEdit />
                            </button>
                        </div>
                        <div className="p-2">
                            <button className="circle-btn btn-gold" onClick={toggleSharePostModal}>
                                <FaCommentDots />
                            </button>
                        </div>
                        <div className="p-2">
                            <button className="circle-btn btn-gold" onClick={handleLogout}>
                                <FaSignOutAlt />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <SharePost
                isOpen={sharePostModal}
                toggle={toggleSharePostModal}
            />
        </>
    )
}