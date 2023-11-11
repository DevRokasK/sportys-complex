import { Button, Container, Form, Row } from "react-bootstrap";
import "../../../assets/css/form.css"

const LoginForm = () => {
    return (
        <Container>
            <Row>
                <h1>Login</h1>
            </Row>

            <Form className="form-gapped">
                <Form.Group>
                    <Form.Label>Username or Email</Form.Label>
                    <Form.Control type="text" placeholder="Enter username or email" required />
                </Form.Group>

                <Form.Group>
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Enter password" required />
                </Form.Group>

                <Button variant="primary" type="submit">
                    Login
                </Button>
            </Form>
        </Container>
    );
};

export default LoginForm;