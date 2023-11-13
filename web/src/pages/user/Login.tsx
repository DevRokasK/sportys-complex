import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';

import AuthContext from '../../components/AuthContext';
import LoginForm from '../../components/user/forms/LoginForm';
import AuthorizationLevel from '../../constants/AuthorizeLevel';

type LoginProperties = {
    redirectUrl: string;
    replace: boolean;
};

type LoginState = {
    hasLoggedIn: boolean;
};

class Login extends Component<LoginProperties, LoginState> {

    constructor(properties: LoginProperties) {
        super(properties);

        this.state = {
            hasLoggedIn: false,
        };
    }

    render() {
        return (
            <AuthContext.Consumer>
                {(context) =>
                    this.state.hasLoggedIn ? (
                        <Navigate to={this.props.redirectUrl} replace={this.props.replace}/>
                    ) : (
                        <div className="d-flex flex-column h-100 align-items-center justify-content-around">
                            <Row className="w-100 text-center">
                                <h1>Hey! Looking for reservations?</h1>
                            </Row>

                            <Row className="w-100 justify-content-center align-items-center">
                                <Col>
                                    <LoginForm
                                        handleSubmit={() => {
                                            this.setLoggedIn();

                                            context.setAuthenticated(true);

                                            context.setAuthorizationLevel(
                                                AuthorizationLevel.Admin
                                            );
                                        }}
                                    />
                                </Col>

                                <Col className="d-flex justify-content-center">
                                    <Image
                                        className="w-75 h-75"
                                        rounded
                                        src="https://prod-ne-cdn-media.puregym.com/media/793337/tennis-player.jpg?quality=750&width=992"
                                    />
                                </Col>
                            </Row>
                        </div>
                    )
                }
            </AuthContext.Consumer>
        );
    }

    setLoggedIn = () => {
        this.setState((s) => ({ ...s, hasLoggedIn: true }));
    };
}

export default Login;
