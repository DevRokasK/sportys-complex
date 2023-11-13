import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';

import AuthContext from '../../AuthContext';

type LogoutFormProperties = {
    handleCancel: () => void;
    handleLogout: () => void;
}

class LogoutForm extends Component<LogoutFormProperties> {
    render = () => {
        return (
            <AuthContext.Consumer>
                {(context) => (
                    <>
                        <Row className="h-25">
                            <Col>
                                <h1>Are you sure you want to logout?</h1>
                            </Col>
                        </Row>

                        <div className="h-50 d-flex flex-column justify-content-center">
                            <Row className="bg-accent-primary h-50 w-100 p-3 rounded">
                                <Col className='d-flex w-25 flex-column align-items-center justify-content-center'>
                                    <Image
                                        src={context.user.avatarUrl}
                                        roundedCircle
                                    />
                                </Col>
                            </Row>

                            <Row className="bg-accent-primary h-50 w-100 p-3 rounded">
                                <Col className='d-flex w-75 flex-column align-items-center justify-content-center gap-3'>
                                    <button
                                        autoFocus
                                        className="bg-accent-dark-hoverable w-25"
                                        onClick={this.props.handleCancel}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        className="bg-accent-dark-hoverable w-25"
                                        onClick={this.props.handleLogout}
                                    >
                                        Logout
                                    </button>
                                </Col>
                            </Row>
                        </div>
                    </>
                )}
            </AuthContext.Consumer>
        );
    };
}

export default LogoutForm;
