import { Formik, Form, Field, ErrorMessage } from "formik";
import { FaShareAlt } from "react-icons/fa"
import { postValidationSchema } from "../validations/postITAppValidations.jsx";
import axios from "axios"
import { useDispatch, useSelector } from "react-redux";
import { getPostsThunk, postByUserThunk, editPostThunk } from "../features/postSlice.jsx"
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
} from "reactstrap"

export default function EditPost({ isOpen, toggle, postId }) {
    const currentUser = useSelector((state) => state.user.currentUser)
    const postToEdit = useSelector((state) => state.post.postToEdit)
    const dispatch = useDispatch();

    const initialPostValues = {
        email: currentUser.email,
        postTitle: postToEdit?.postTitle || "",
        postMsg: postToEdit?.postMsg || "",
        isMap: postToEdit?.lat != null && postToEdit?.lng != null,
        lat: postToEdit?.lat ?? null,
        lng: postToEdit?.lng ?? null,
        edited: true
    };

    // Submit Post
    const handleEditPost = async (values, { resetForm }) => {
        console.log(values)
        const result = await dispatch(
            editPostThunk({
                postId,
                postData: values
            })
        );
        if (editPostThunk.fulfilled.match(result)) {
            await dispatch(getPostsThunk());
            await dispatch(postByUserThunk(currentUser.email));
            resetForm();
            toggle();
        } else {
            console.log("Update failed:", result.payload);
        }
    };
    
    return (
        <>
            <Modal
                isOpen={isOpen}
                toggle={toggle}
                centered
                className="p-4"
            >

                <div className="popup-box p-2">
                    <ModalBody>
                        {/* <h2>
                            Edit Post - {postId} <FaLock />
                        </h2> */}
                        <div className="row">
                            <div className="col d-flex justify-content-center"><Logo /></div>
                            <div className="col d-flex justify-content-end align-items-center">
                                <h2 className="text-end purple-icon" style={{ marginRight: "20px" }}>edit<FaShareAlt /></h2>
                            </div>
                        </div>
                        <hr />
                        <Formik
                            initialValues={initialPostValues}
                            enableReinitialize
                            validationSchema={postValidationSchema}
                            onSubmit={handleEditPost}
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

                                            setFieldValue(
                                                "lat",
                                                position.coords.latitude
                                            );

                                            setFieldValue(
                                                "lng",
                                                position.coords.longitude
                                            );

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
                                                UPDATE POST
                                            </Button>

                                        </div>

                                    </Form>
                                );
                            }}

                        </Formik>

                    </ModalBody>

                </div>

            </Modal>
        </>
    )
}