import { observer } from 'mobx-react';
import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';

import LoginForm from '../../components/auth/login/LoginForm';
import AuthSuccess from '../../models/auth/AuthSuccess';
import { LoginScheme } from '../../models/auth/LoginScheme';
import Result, { resultOfError } from '../../models/Result';
import backendAxios from '../../services/Axios';
import { IAuthContextStore } from '../../stores/AuthContextStore';

type LoginProperties = {
    redirectUrl: string;
    replace: boolean;
    store: IAuthContextStore;
};

type LoginState = {
    redirectForEmailVerification: boolean;
    result: Result;
};

class Login extends Component<LoginProperties, LoginState> {
    constructor(properties: LoginProperties) {
        super(properties);

        this.state = {
            redirectForEmailVerification: false,
            result: undefined
        };
    }

    redirect = () => {
        this.setState({ redirectForEmailVerification: true });
    };

    render() {
        return this.state.redirectForEmailVerification ? (
            <Navigate to={this.props.redirectUrl} replace={this.props.replace} />
        ) : this.props.store.loading ? (
            <h1 className='text-center'>Loading...</h1>
        ) : (
            <div className='d-flex flex-column h-100 align-items-center justify-content-around'>
                <Row className='w-100 text-center'>
                    <h1>Hey! Looking for reservations?</h1>
                </Row>

                <Row className='w-100 justify-content-center align-items-center'>
                    <Col>
                        {this.state.result && (
                            <div className='alert alert-danger' role='alert'>
                                <strong>{this.state.result.message}</strong>

                                {this.state.result.messages?.length > 0 && (
                                    <ul>
                                        {this.state.result.messages?.map((error) => (
                                            <li key={error}>{error}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )}

                        <LoginForm
                            onSubmit={async (loginForm: LoginScheme, resetPassword: () => void) => {
                                const isEmail = loginForm.emailOrUsername.includes("@");

                                backendAxios
                                    .post<AuthSuccess>("/auth/login", {
                                        ...loginForm,
                                        email: isEmail ? loginForm.emailOrUsername : undefined,
                                        username: isEmail ? undefined : loginForm.emailOrUsername
                                    })
                                    .then((response) => {
                                        this.props.store.performLogin(
                                            response.data.tokenJwt,
                                            response.data.user
                                        );
                                        
                                        if (!response.data.user.emailConfirmed) {
                                            this.redirect();
                                        }
                                    })
                                    .catch((e) => {
                                        this.setState({
                                            ...this.state,
                                            result: resultOfError(e)
                                        });
                                    })
                                    .finally(resetPassword);
                            }}
                        />
                    </Col>

                    <Col className='d-flex justify-content-center'>
                        <Image
                            className='w-75 h-75'
                            rounded
                            src='https://prod-ne-cdn-media.puregym.com/media/793337/tennis-player.jpg?quality=750&width=992'
                        />
                    </Col>
                </Row>
            </div>
        );
    }
}

export default observer(Login);
