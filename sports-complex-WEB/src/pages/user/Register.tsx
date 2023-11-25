import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';

import AuthContext from '../../components/AuthContext';
import RegisterForm from '../../components/user/forms/RegisterForm';

type RegisterProperties = {
    redirectUrl: string;
    replace: boolean;
};

type RegisterState = {
    hasRegistered: boolean;
};

class Register extends Component<RegisterProperties, RegisterState> {
    constructor(properties: RegisterProperties) {
        super(properties);

        this.state = {
            hasRegistered: false,
        };
    }

    render() {
        return (
            <AuthContext.Consumer>
                {(context) =>
                    this.state.hasRegistered ? (
                        <Navigate
                            to={this.props.redirectUrl}
                            replace={this.props.replace}
                        />
                    ) : (
                        <div className="d-flex flex-column h-100 align-items-center justify-content-around">
                            <Row className="w-100 text-center">
                                <h1>Welcome! Hope you find it well here.</h1>
                            </Row>

                            <Row className="w-100 justify-content-center align-items-center">
                                <Col>
                                    <RegisterForm
                                        handleSubmit={() => {
                                            this.setRegistered();

                                            context.setAuthenticated(true);

                                            context.setAuthorizationLevel(2);
                                        }}
                                    />
                                </Col>

                                <Col className="d-flex justify-content-center">
                                    <Image
                                        className="w-75 h-75"
                                        rounded
                                        src="https://img.freepik.com/premium-photo/old-people-healthy-lifestyles-gym-fitness-doing-sport-elderly-people-hiking-happy-fitness-relax-trekking-together-health-wellness-sport-active-lifestyle-motivation-with-cardio_771426-7384.jpg"
                                    />
                                </Col>
                            </Row>
                        </div>
                    )
                }
            </AuthContext.Consumer>
        );
    }

    setRegistered = () => {
        this.setState((s) => ({ ...s, hasRegistered: true }));
    };
}

export default Register;
