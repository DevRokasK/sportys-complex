import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';

import { IUser } from '../../models/user/User';

type ProfileFormProperties = {
    user: IUser;
};

class ProfileForm extends Component<ProfileFormProperties> {
    render() {
        const unknown = <span className='text-danger'>N/A</span>;
        const user = this.props.user;

        return (
            <>
                <Row className='h-25'>
                    <Col>
                        <h1>Profile</h1>
                    </Col>
                </Row>

                <div className='h-75 d-flex flex-column justify-content-center'>
                    <Row className='bg-accent-primary h-75 w-100 p-3 rounded'>
                        <Col className='d-flex w-50 h-100 align-items-center justify-content-center'>
                            <Image
                                className='h-50 w-25 p-3 bg-accent-light'
                                src={user.avatarUrl}
                                roundedCircle
                            />
                        </Col>

                        <Col className='d-flex w-25 flex-column align-items-start justify-content-center'>
                            <strong>User Details</strong>

                            <ul>
                                <li>
                                    <strong>Username:</strong> {user.userName}
                                </li>

                                <li>
                                    <strong>Email:</strong> {user.email}
                                    {!user.emailConfirmed && (
                                        <>
                                            <br />

                                            <span className='small'>
                                                ❌ Verify your email to fully unlock our system
                                            </span>
                                        </>
                                    )}
                                </li>

                                <li>
                                    <strong>First Name:</strong>{" "}
                                    {user.firstName?.length > 0 ? user.firstName : unknown}
                                </li>

                                <li>
                                    <strong>Last Name:</strong>{" "}
                                    {user.lastName?.length > 0 ? user.lastName : unknown}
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
                                            {user.client.dateLastLogin.toLocaleString()}
                                        </li>

                                        <li>
                                            <strong>Register Date:</strong>{" "}
                                            {user.client.dateRegister.toLocaleString()}
                                        </li>

                                        <li>
                                            <strong>Damage Unpaid:</strong>{" "}
                                            {user.client.damageUnpaid} €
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
                                            <strong>Bank Number:</strong>{" "}
                                            {user.administrator.bankNumber}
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

                    <Row className='h-75 w-100 p-3 rounded'>
                        <p className='d-flex small justify-content-end'>
                            Want to edit your profile? Contact our support in any of our rooms
                            services.
                        </p>
                    </Row>
                </div>
            </>
        );
    }
}

export default ProfileForm;
