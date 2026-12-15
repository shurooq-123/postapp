import { Col, Container, Row } from "reactstrap";

import Posts from "./Posts"
import CurrentUser from "./CurrentUser"
import ActiveUsers from "./ActiveUsers"
import Header from "./Header"
import Footer from "./Footer"

export default function Home() {
    return (
        <>
            <Header />
            <Row>
                <Col lg={2} xl={2} md={12} className="p-2">
                    <CurrentUser />
                </Col>
                <Col lg={7} xl={7} md={12} className="p-2">
                    <Posts />
                </Col>
                <Col lg={3} xl={3} md={12} className="p-2">
                    <ActiveUsers />
                </Col>
            </Row>
            <Footer />
        </>
    )
}