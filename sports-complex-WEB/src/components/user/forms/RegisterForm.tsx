import '../../../assets/css/form.css';

import { Component } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

type RegisterFormProperties = {
    handleSubmit: () => void;
}

class RegisterForm extends Component<RegisterFormProperties> {
    render = () => {
        return (
            <Container>
                <Row>
                    <h1>Register</h1>
                </Row>

                <Form
                    className="form-gapped"
                    onSubmit={(e) => {
                        e.preventDefault();

                        this.props.handleSubmit();
                    }}
                >
                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter name"
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Surname</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter surname"
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Username</Form.Label>

                                <Form.Control
                                    type="text"
                                    placeholder="Enter username"
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Password</Form.Label>

                                <Form.Control
                                    type="password"
                                    placeholder="Enter password"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Confirm Password</Form.Label>

                                <Form.Control
                                    type="password"
                                    placeholder="Confirm password"
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Email</Form.Label>

                                <Form.Control
                                    type="email"
                                    placeholder="Enter email"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Birth Date</Form.Label>

                                <Form.Control type="date" required />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Phone Number</Form.Label>

                                <Form.Control
                                    type="tel"
                                    placeholder="Enter phone number"
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Avatar URL</Form.Label>

                                <Form.Control
                                    type="url"
                                    placeholder="Enter avatar URL"
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <button
                        className="bg-accent-primary-hoverable"
                        type="submit"
                    >
                        Register
                    </button>

                    <NavLink
                        className="bg-accent-primary-hoverable"
                        to="/page/user/login"
                    >
                        <button className="w-100 bg-accent-primary-hoverable">
                            Already registered? Login
                        </button>
                    </NavLink>
                </Form>
            </Container>
        );
    };
}

export default RegisterForm;
