import { Component } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';

class CreateForm extends Component {
    render() {
        return (
            <Container>
                <Row>
                    <h1>Create New User</h1>
                </Row>

                <Form
                    className="form-gapped"
                    onSubmit={(e) => {
                        e.preventDefault();

                        // this.props.handleSubmit();
                    }}
                >
                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>First Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter first name"
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Last Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter last name"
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
                        Create
                    </button>
                </Form>
            </Container>
        );
    };
}

export default CreateForm;
