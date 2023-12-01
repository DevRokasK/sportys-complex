import { Component } from 'react';
import { Col, Container, Image, Row } from 'react-bootstrap';

import { IUser } from '../../models/user/User';

type ViewFormProperties = {
    user: IUser;
};

class ViewForm extends Component<ViewFormProperties> {
    render() {
        const unknown = <span className='text-danger'>N/A</span>;
        const user = this.props.user;

        return (
            <Container className='w-100'>
                <Row>
                    <h1>View User</h1>
                </Row>

                <Row>
                    <Col className='d-flex w-100 h-100 align-items-center justify-content-center'>
                        <Image
                            className='h-50 w-25 p-3 bg-accent-light'
                            src={user.avatarUrl}
                            roundedCircle
                        />
                    </Col>
                </Row>

                <Row className='bg-accent-primary h-100 w-100 rounded p-3 m-0'>
                    <Col className='d-flex w-25 flex-column align-items-start justify-content-center'>
                        <strong>User Details</strong>

                        <ul>
                            <li>
                                <strong>Username:</strong> {user.userName}
                            </li>

                            <li>
                                <strong>Email:</strong> {user.email}
                                {!user.emailVerified && <p className='small'>❌ Not verified</p>}
                            </li>

                            <li>
                                <strong>First Name:</strong> {user.firstName ?? unknown}
                            </li>

                            <li>
                                <strong>Last Name:</strong> {user.lastName ?? unknown}
                            </li>

                            <li>
                                <strong>Phone:</strong> {user.phone}
                            </li>
                        </ul>

                        {user.client && (
                            <>
                                <strong>Client Details</strong>

                                <ul>
                                    <li>
                                        <strong>Last Login:</strong>{" "}
                                        {user.client.dateLastLogin.toLocaleTimeString()}
                                    </li>

                                    <li>
                                        <strong>Register Date:</strong>{" "}
                                        {user.client.dateRegister.toLocaleTimeString()}
                                    </li>

                                    <li>
                                        <strong>Damage Unpaid:</strong> {user.client.damageUnpaid}
                                    </li>
                                </ul>
                            </>
                        )}

                        {user.administrator && (
                            <>
                                <strong>Administrator Details</strong>

                                <ul>
                                    <li>
                                        <strong>Address:</strong> {user.administrator.address}
                                    </li>

                                    <li>
                                        <strong>Bank Number:</strong> {user.administrator.bankNumber}
                                    </li>

                                    <li>
                                        <strong>Personal Code:</strong>{" "}
                                        {user.administrator.personalCode}
                                    </li>
                                </ul>
                            </>
                        )}
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default ViewForm;
