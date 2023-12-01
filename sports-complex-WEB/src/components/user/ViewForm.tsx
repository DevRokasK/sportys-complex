import { Component } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';

import { IUser } from '../../models/user/User';

type ViewFormProperties = {
    user: IUser;
};

class ViewForm extends Component<ViewFormProperties> {
    render() {
        return (
            <Container>
                <Row>
                    <h1>View User</h1>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label className='fw-bold'>First Name</Form.Label>
                            <p>{this.props.user.firstName}</p>
                        </Form.Group>
                    </Col>

                    <Col>
                        <Form.Group>
                            <Form.Label className='fw-bold'>Last Name</Form.Label>
                            <p>{this.props.user.lastName}</p>
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label className='fw-bold'>Username</Form.Label>
                            <p>{this.props.user.userName}</p>
                        </Form.Group>
                    </Col>

                    <Col>
                        <Form.Group>
                            <Form.Label className='fw-bold'>Email</Form.Label>
                            <p>{this.props.user.email}</p>
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label className='fw-bold'>Birth Date</Form.Label>
                            <p>
                                {(this.props.user.birthDate ?? new Date())
                                    .toISOString()
                                    .substring(0, 10)}
                            </p>
                        </Form.Group>
                    </Col>

                    <Col>
                        <Form.Group>
                            <Form.Label className='fw-bold'>Phone Number</Form.Label>
                            <p>{this.props.user.phone}</p>
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label className='fw-bold'>Avatar URL</Form.Label>
                            <p>{this.props.user.avatarUrl}</p>
                        </Form.Group>
                    </Col>
                </Row>
            </Container>
        );
    };
}

export default ViewForm;
