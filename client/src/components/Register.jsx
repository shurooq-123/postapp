import { Alert, Container, FormGroup, Label, Button, Spinner } from "reactstrap"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { FaLock, FaLockOpen, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { registerValidationSchema } from "../validations/postITAppValidations.jsx"
import { registerThunk } from "../features/userSlice.jsx"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import Logo from "./Logo"



export default function Register() {
    const { isLoading, isError, message } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const initialValues = {
        email: "",
        password: "",
        confPassword: "",
        userName: "",
        profilePic: ""
    }


    const goToLogin = () => {
        navigate("/")
    }

    const handleRegister = (values, { resetForm }) => {
        // dispatch(resetStatus());
        const result = dispatch(registerThunk(values));
        if (registerThunk.fulfilled.match(result)) {
            resetForm();
            // Smooth transition to Home
            // navigate("/home", { replace: true });
        }
    };
    return (
        <>
            <Container className="d-flex justify-content-center align-items-center">

                <div className="col-sm-12 col-md-6 col-lg-4 login-box p-3">
                    {
                        message &&
                        <Alert color="danger">{message}</Alert>
                    }

                    <div className="row">
                        <div className="col d-flex justify-content-center"><Logo /></div>
                        <div className="col d-flex justify-content-end align-items-center">
                            <h2 className="text-end purple-icon" style={{ marginRight: "20px" }}>signup<FaUserPlus /></h2>
                        </div>
                    </div>
                    <hr />
                    <Formik
                        initialValues={initialValues}
                        validationSchema={registerValidationSchema}
                        onSubmit={handleRegister}
                    >
                        <Form>
                            <FormGroup className="p-1">
                                <Label className="p-1">Login ID</Label>
                                <Field
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    className="form-control"
                                />
                                <ErrorMessage
                                    name="email"
                                    component="span"
                                    className="text-danger"
                                />
                            </FormGroup>

                            <FormGroup className="p-1">
                                <Label className="p-1">Password</Label>
                                <Field
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    className="form-control"
                                />
                                <ErrorMessage
                                    name="password"
                                    component="span"
                                    className="text-danger"
                                />
                            </FormGroup>

                            <FormGroup className="p-1">
                                <Label className="p-1">Confirm Password</Label>
                                <Field
                                    type="password"
                                    name="confPassword"
                                    placeholder="Enter confirm password"
                                    className="form-control"
                                />
                                <ErrorMessage
                                    name="confPassword"
                                    component="span"
                                    className="text-danger"
                                />
                            </FormGroup>

                            <FormGroup className="p-1">
                                <Label className="p-1">Full Name</Label>
                                <Field
                                    type="text"
                                    name="userName"
                                    placeholder="Enter your full Name"
                                    className="form-control"
                                />
                                <ErrorMessage
                                    name="userName"
                                    component="span"
                                    className="text-danger"
                                />
                            </FormGroup>
                            <FormGroup className="p-1">
                                <Label className="p-1">Profile Picture URL</Label>
                                <Field
                                    type="text"
                                    name="profilePic"
                                    placeholder="Enter your profile picture url"
                                    className="form-control"
                                />
                                <ErrorMessage
                                    name="profilePic"
                                    component="span"
                                    className="text-danger"
                                />
                            </FormGroup>
                            <div className="row">
                                <div className="col p-2 d-flex justify-content-start" style={{ marginLeft: "15px" }}>
                                    <Button className="ovel-btn btn-purple" type="button" onClick={goToLogin}>
                                        GO TO LOGIN &nbsp; <FaLock />
                                    </Button>
                                </div>

                                <div className="col p-2 d-flex justify-content-end" style={{ marginRight: "15px" }}>
                                    <Button className="ovel-btn btn-purple" type="submit" onClick={handleRegister}>

                                        {
                                            isLoading ?
                                                <>
                                                    <Spinner size="sm" className="me-2">&nbsp;</Spinner>
                                                </>
                                                :
                                                <>
                                                    REGISTER &nbsp; <FaUserPlus />
                                                </>
                                        }
                                    </Button>

                                </div>
                            </div>
                        </Form>
                    </Formik>
                </div>
            </Container>
        </>
    )
}