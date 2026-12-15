import { Col, Container, Row } from "reactstrap";
import txt from "./text.jsx"

import { FaRegCopyright } from "react-icons/fa";

export default function Home_() {
    const avatar = "https://c8.alamy.com/comp/2J3B303/3d-illustration-of-smiling-businessman-close-up-portrait-cute-cartoon-man-avatar-character-face-isolated-on-white-background-2J3B303.jpg"
    return (
        <>
            <Container fluid className="app-body">
                <Row>
                    <div className="row p-2 header-box">
                        <div className="col logo">
                            <p className="logo-text">PostIT</p>
                            <span className="logo-tagline">connect &gt; share !</span>
                        </div>
                        <div className="col header-buttons">
                            <div className="row">
                                <div className="col"><button className="btn btn-warning">P</button></div>
                                <div className="col"><button className="btn btn-warning">E</button></div>
                                <div className="col"><button className="btn btn-warning">L</button></div>
                            </div>
                        </div>
                    </div>
                </Row>
                <Row>
                    <Col lg={2} className="p-2">
                        <div className="current-user-box">
                            <p className="text-center">welcome</p>
                            <p className="text-center"><img src={avatar} className="img rounded-circle avatar" /></p>
                            <p className="text-center">MOHAMMED MUSHTAQ AHAMED</p>
                            <hr />
                            <p className="text-center">Total Posts : 3</p>
                        </div>
                    </Col>
                    <Col lg={7} className="p-2">
                        <div className="post-box">
                            <p>{txt}</p>
                        </div>
                    </Col>
                    <Col lg={3} className="p-2">
                        {/* Active User Box */}
                        <div className="active-user-box">
                            <p className="text-center">Active Users</p>
                            <div className="row p-2">
                                <hr />
                                <div className="col-2"><img src={avatar} className="img-thumbnail" /></div>
                                <div className="col-10">
                                    <p className="active-user-name">MOHAMMED MUSHTAQ AHAMED</p>
                                    <p className="active-user-email">mohammed.mushtaq@utas.edu.om</p>
                                </div>
                            </div>

                            <div className="row p-2">
                                <hr />
                                <div className="col-2"><img src={avatar} className="img-thumbnail" /></div>
                                <div className="col-10">
                                    <p className="active-user-name">MOHAMMED MUSHTAQ AHAMED</p>
                                    <p className="active-user-email">mohammed.mushtaq@utas.edu.om</p>
                                </div>
                            </div>

                            <div className="row p-2">
                                <hr />
                                <div className="col-2"><img src={avatar} className="img-thumbnail" /></div>
                                <div className="col-10">
                                    <p className="active-user-name">MOHAMMED MUSHTAQ AHAMED</p>
                                    <p className="active-user-email">mohammed.mushtaq@utas.edu.om</p>
                                </div>
                            </div>

                            <div className="row p-2">
                                <hr />
                                <div className="col-2"><img src={avatar} className="img-thumbnail" /></div>
                                <div className="col-10">
                                    <p className="active-user-name">MOHAMMED MUSHTAQ AHAMED</p>
                                    <p className="active-user-email">mohammed.mushtaq@utas.edu.om</p>
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row>
                    <div className="footer-box">
                        <p className="copyright"><FaRegCopyright /> Copyright</p>
                    </div>
                </Row>
            </Container>

        </>
    )
}