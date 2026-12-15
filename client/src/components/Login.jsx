import { Alert, Container, FormGroup, Label, Button, Spinner } from "reactstrap"
import { Formik, Form, Field, ErrorMessage } from "formik"
import { FaLock, FaLockOpen, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { loginValidationSchema } from "../validations/postITAppValidations.jsx"
import { useNavigate } from "react-router-dom"
import { loginThunk } from "../features/userSlice.jsx"
import { useDispatch, useSelector } from "react-redux";
import Logo from "./Logo"



export default function Login() {
    // const [loginError, setLoginError] = useState(false)

    const initialValues = {
        email: "",
        password: ""
    }

    // const handleSubmit = (values, { resetForm }) => {
    //     const validUser = {
    //         email: "mohammed.mushtaq@utas.edu.om",
    //         password: "123456"
    //     }

    //     if (values.email !== validUser.email || values.password !== validUser.password) {
    //         setLoginError(true)
    //         return
    //     }
    //     setLoginError(false)
    //     alert("Login Successful!")
    //     resetForm()
    //     navigate("/home")
    // }



    const handleRegister = () => {
        navigate("/register")
    }


    const { isLoading, isError, message } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = (values, { resetForm }) => {
        // dispatch(resetStatus());
        const result = dispatch(loginThunk(values));
        if (loginThunk.fulfilled.match(result)) {
            resetForm();
            // Smooth transition to Home
            navigate("/home", { replace: true });
        }
    };
    return (
        <Container className="d-flex justify-content-center align-items-center">

            <div className="col-sm-12 col-md-6 col-lg-4 login-box p-3">
                {isError && (
                    <Alert color="danger">
                        Invalid email or password!
                    </Alert>
                )}
                <div className="row">
                    <div className="col d-flex justify-content-center"><Logo /></div>
                    <div className="col d-flex justify-content-end align-items-center">
                        <h2 className="text-end purple-icon" style={{marginRight: "20px"}}>login<FaLock /></h2>
                    </div>
                </div>
                <hr />
                <Formik
                    initialValues={initialValues}
                    validationSchema={loginValidationSchema}
                    onSubmit={handleLogin}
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

                        <div className="p-2 d-flex justify-content-end">
                            <Button className="ovel-btn btn-purple" type="button" onClick={handleRegister} style={{ marginRight: "20px" }}>
                                SIGNUP &nbsp; <FaUserPlus />
                            </Button>
                            <Button className="ovel-btn btn-purple" type="submit" style={{ marginRight: "0px" }}>
                                {
                                    isLoading ?
                                        <>
                                            <Spinner size="sm" className="me-2">&nbsp;</Spinner>
                                        </> 
                                        :
                                        <>
                                            LOGIN &nbsp; <FaSignInAlt />
                                        </>
                                }
                            </Button>
                        </div>
                    </Form>
                </Formik>
            </div>
        </Container>
    )
}