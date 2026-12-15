import { Formik, Form, Field, ErrorMessage } from "formik";
import { postValidationSchema } from "../validations/postITAppValidations.jsx";
import axios from "axios"
import { sharePostThunk, getPostsThunk, postByUserThunk, likePostThunk, getActiveUsersThunk } from "../features/postSlice.jsx"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import Logo from "./Logo.jsx";

import {
    Modal,
    ModalBody,
    FormGroup,
    Label,
    Input,
    Button,
    Row,
    Col
} from "reactstrap";

import { FaLock } from "react-icons/fa";
import { FaShareAlt } from "react-icons/fa";

export default function SharePost({ isOpen, toggle }) {
    // const { isLoading, isError, message } = useSelector((state) => state.user);
    const currentUser = useSelector((state) => state.user.currentUser)
    const dispatch = useDispatch();
    const initialPostValues = {
        email: currentUser.email,
        postTitle: "",
        postMsg: "",
        isMap: false,
        lat: null,
        lng: null
    };

    // Submit Post
    const handlePost = async (values, { resetForm }) => {
        //console.log(values)
        const result = await dispatch(sharePostThunk(values));
        await dispatch(getPostsThunk())

        // dispatch(likePostThunk({ postId, email: currentUser.email }))

        // dispatch(getActiveUsersThunk())
        await dispatch(postByUserThunk(currentUser.email))

        if (sharePostThunk.fulfilled.match(result)) {
            resetForm();
            // Smooth transition to Home
            // navigate("/home", { replace: true });
        }

        resetForm();
        toggle();
    };

    return (
        <Modal
            isOpen={isOpen}
            toggle={toggle}
            centered
            className="p-4"
        >

            <div className="popup-box p-2">
                <ModalBody>
                    <div className="row">
                        <div className="col d-flex justify-content-center"><Logo /></div>
                        <div className="col d-flex justify-content-end align-items-center">
                            <h2 className="text-end purple-icon" style={{ marginRight: "20px" }}>share<FaShareAlt /></h2>
                        </div>
                    </div>
                    <hr />
                    <Formik
                        initialValues={initialPostValues}
                        validationSchema={postValidationSchema}
                        onSubmit={handlePost}
                    >

                        {({
                            values,
                            setFieldValue,
                            resetForm
                        }) => {

                            // Close Modal
                            const handleClose = () => {
                                resetForm();
                                toggle();
                            };

                            // Get Current Location
                            const handleMap = (e) => {
                                const checked = e.target.checked;
                                setFieldValue("isMap", checked);

                                if (!checked) {
                                    setFieldValue("lat", null);
                                    setFieldValue("lng", null);
                                    return;
                                }

                                if (!navigator.geolocation) {
                                    alert("Geolocation is not supported by your browser.");
                                    setFieldValue("isMap", false);
                                    return;
                                }

                                navigator.geolocation.getCurrentPosition(
                                    (position) => {
                                        setFieldValue("lat", position.coords.latitude);
                                        setFieldValue("lng", position.coords.longitude);
                                    },
                                    (error) => {
                                        console.error(error.message);
                                        alert("Unable to retrieve your location. Please check location permissions.");
                                        setFieldValue("isMap", false);
                                        setFieldValue("lat", null);
                                        setFieldValue("lng", null);
                                    },

                                    {
                                        enableHighAccuracy: true,
                                        timeout: 10000,
                                        maximumAge: 0
                                    }
                                );
                            };

                            return (
                                <Form>
                                    {/* Post Title */}
                                    <FormGroup className="p-1">
                                        <Label className="p-1">
                                            Post Title
                                        </Label>
                                        <Field
                                            type="text"
                                            name="postTitle"
                                            placeholder="Enter Post Title"
                                            className="form-control"
                                        />
                                        <ErrorMessage
                                            name="postTitle"
                                            component="div"
                                            className="text-danger"
                                        />
                                    </FormGroup>
                                    {/* Post Message */}
                                    <FormGroup className="p-1">
                                        <Label className="p-1">
                                            Post Message
                                        </Label>
                                        <Field
                                            as="textarea"
                                            name="postMsg"
                                            rows="4"
                                            placeholder="Enter Post Message"
                                            className="form-control"
                                        />
                                        <ErrorMessage
                                            name="postMsg"
                                            component="div"
                                            className="text-danger"
                                        />
                                    </FormGroup>
                                    {/* Location Switch */}
                                    <FormGroup
                                        switch
                                        className="p-1"
                                        style={{ marginLeft: "35px" }}
                                    >
                                        <Input
                                            type="switch"
                                            id="isMap"
                                            checked={values.isMap}
                                            onChange={handleMap}
                                        />
                                        <Label check for="isMap">
                                            Get Current Location
                                        </Label>
                                    </FormGroup>
                                    {/* Latitude and Longitude */}
                                    <FormGroup>
                                        <Row>
                                            <Col>
                                                <Input
                                                    type="number"
                                                    placeholder="Latitude"
                                                    value={values.lat ?? ""}
                                                    readOnly
                                                />
                                            </Col>
                                            <Col>
                                                <Input
                                                    type="number"
                                                    placeholder="Longitude"
                                                    value={values.lng ?? ""}
                                                    readOnly
                                                />
                                            </Col>
                                        </Row>
                                    </FormGroup>
                                    <hr />
                                    {/* Buttons */}
                                    <div className="p-2 d-flex justify-content-end">
                                        <Button
                                            className="ovel-btn btn-purple"
                                            type="button"
                                            style={{ marginRight: "20px" }}
                                            onClick={handleClose}
                                        >
                                            CANCEL
                                        </Button>
                                        <Button
                                            className="ovel-btn btn-purple"
                                            type="submit"
                                        >
                                            SHARE POST
                                        </Button>
                                    </div>
                                </Form>
                            );
                        }}
                    </Formik>
                </ModalBody>
            </div>
        </Modal>
    );
}
