import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';

import AuthContext from '../../AuthContext';

class ProfileForm extends Component {
    render = () => {
        return (
            <AuthContext.Consumer>
                {(context) => (
                    <>
                        <Row className='h-25'>
                            <Col>
                                <h1>Profile</h1>
                            </Col>
                        </Row>
                        
                        <div className="h-75 d-flex flex-column justify-content-center">
                            <Row className="bg-accent-primary h-75 w-100 p-3 rounded">
                                <Col className="d-flex w-25 align-items-center justify-content-center">
                                    <Image
                                        src={context.user.avatarUrl}
                                        roundedCircle
                                    />
                                </Col>

                                <Col className="d-flex w-25 flex-column align-items-start justify-content-center">
                                    <p>
                                        <strong>Name:</strong>{" "}
                                        {context.user.name}
                                    </p>
                                    <p>
                                        <strong>Surname:</strong>{" "}
                                        {context.user.surname}
                                    </p>
                                    <p>
                                        <strong>Username:</strong>{" "}
                                        {context.user.username}
                                    </p>
                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {context.user.email}
                                    </p>
                                </Col>
                            </Row>
                            
                            <Row className="h-75 w-100 p-3 rounded">
                                <p className='d-flex small justify-content-end'>
                                    Want to edit your profile? Contact our support in any of our rooms service.
                                </p>
                            </Row>
                        </div>
                    </>
                )}
            </AuthContext.Consumer>
        );
    };
}

export default ProfileForm;
