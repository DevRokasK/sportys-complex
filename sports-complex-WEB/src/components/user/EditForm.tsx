import { Component } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';

import { IUser } from '../../models/user/User';

type EditFormProperties = {
    user: IUser;
};

class EditForm extends Component<EditFormProperties> {
    render() {
        return (
            <Container>
                <Row>
                    <h1>Edit User</h1>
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
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter first name"
                                    defaultValue={this.props.user.firstName}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Surname</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter last name"
                                    defaultValue={this.props.user.lastName}
                                    required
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
                                    defaultValue={this.props.user.userName}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter email"
                                    defaultValue={this.props.user.email}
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
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Birth Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    defaultValue={(
                                        this.props.user.birthDate ?? new Date()
                                    )
                                        .toISOString()
                                        .substring(0, 10)}
                                    required
                                />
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
                                    defaultValue={this.props.user.phone}
                                />
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Avatar URL</Form.Label>
                                <Form.Control
                                    type="url"
                                    placeholder="Enter avatar URL"
                                    defaultValue={this.props.user.avatarUrl}
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <button className="bg-accent-primary-hoverable" type="submit">Save Changes</button>
                </Form>
            </Container>
        );
    };
}

export default EditForm;
