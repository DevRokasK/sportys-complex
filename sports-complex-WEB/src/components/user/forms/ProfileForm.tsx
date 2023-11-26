import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';

import { IUser } from '../../../models/user/User';

type ProfileFormProperties = {
    user: IUser;
}

class ProfileForm extends Component<ProfileFormProperties> {

    render() {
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
                        <Col className='d-flex w-25 align-items-center justify-content-center'>
                            <Image src={user.avatarUrl} roundedCircle />
                        </Col>

                        <Col className='d-flex w-25 flex-column align-items-start justify-content-center'>
                            <p>
                                <strong>Name:</strong> {user.name}
                            </p>
                            <p>
                                <strong>Surname:</strong> {user.surname}
                            </p>
                            <p>
                                <strong>Username:</strong> {user.username}
                            </p>
                            <p>
                                <strong>Email:</strong> {user.email}
                                {!user.emailVerified && <p className='small'>❌ Verify your email to fully unlock our system</p>}
                            </p>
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
    };
}

export default ProfileForm;
