import { Button, Container, Form, Row } from "react-bootstrap";
import "../../../assets/css/form.css"

const RegisterForm = () => {
    return (
        <Container>
            <Row>
                <h1>Register</h1>
            </Row>

            <Row>
                <Form className="form-gapped">
                    <Form.Group >
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" placeholder="Enter name" />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Surname</Form.Label>
                        <Form.Control type="text" placeholder="Enter surname" />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Username</Form.Label>
                        <Form.Control type="text" placeholder="Enter username" required />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Enter password" required />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control type="password" placeholder="Confirm password" required />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" required />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Birth Date</Form.Label>
                        <Form.Control type="date" required />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control type="tel" placeholder="Enter phone number" />
                    </Form.Group>

                    <Form.Group >
                        <Form.Label>Avatar URL</Form.Label>
                        <Form.Control type="url" placeholder="Enter avatar URL" />
                    </Form.Group>

                    <Button variant="primary" type="submit">
                        Register
                    </Button>
                </Form>
            </Row>
        </Container>
    );
};

export default RegisterForm;