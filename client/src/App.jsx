import "bootstrap/dist/css/bootstrap.css"
import "./styles/postITAppStyles.css"
import { FaSignOutAlt, FaUserEdit, FaShareAlt, FaCommentDots } from "react-icons/fa"
import { Col, Container, Row } from "reactstrap"
import { useSelector } from "react-redux"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Login from "./components/Login"
import Register from "./components/Register"
import Home from "./components/Home"



function App() {
  const email = useSelector((state) => state.user.currentUser?.email)
  
  return (
    <>
      <Container fluid className="main-container">

        {/* <Home /> */}
        {/* <Login /> */}
        {/* <Register /> */}
        {/* <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/home" element={<Home />} />
          </Routes>
        </BrowserRouter> */}
        <BrowserRouter>
          <Routes>
            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/"
              element={email ? <Navigate to="/home" replace /> : <Login />}
            />

            <Route
              path="/home"
              element={email ? <Home /> : <Navigate to="/" replace />}
            />

            <Route
              path="*"
              element={<Navigate to={email ? "/home" : "/"} replace />}
            />
          </Routes>
        </BrowserRouter>
      </Container>
    </>
  )
}

export default App
