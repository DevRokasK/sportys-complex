import { Button, Col, Container, Row } from "react-bootstrap";

/**
 * Should be used within some dialog (module)
 */
const LogoutForm = () => {
    const handleLogout = () => { };

    const handleCancel = () => { };

    return (
        <Container>
            <Row>
                <h1>Logout</h1>
            </Row>
            <Row>
                <p>Are you sure you want to logout?</p>
            </Row>
            <Row className="w-50">
                <Col>
                    <Button autoFocus className="w-100" variant="secondary" onClick={handleCancel}>
                        No
                    </Button>
                </Col>

                <Col>
                    <Button className="w-100" variant="primary" onClick={handleLogout}>
                        Yes
                    </Button>
                </Col>
            </Row>
        </Container>
    );
};

export default LogoutForm;