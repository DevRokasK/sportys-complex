import { observer } from 'mobx-react';
import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';

import RegisterForm from '../../components/auth/register/RegisterForm';
import AuthSuccess from '../../models/auth/AuthSuccess';
import { RegisterScheme } from '../../models/auth/RegisterScheme';
import Result, { resultOfError } from '../../models/Result';
import backendAxios from '../../services/axios';
import { IAuthContextStore } from '../../stores/AuthContextStore';

type RegisterProperties = {
    redirectUrl: string;
    replace: boolean;
    store: IAuthContextStore;
};

type RegisterState = {
    redirectForEmailVerification: boolean;
    result: Result;
};

class Register extends Component<RegisterProperties, RegisterState> {
    constructor(properties: RegisterProperties) {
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
                    <h1>Welcome! Hope you find it well here.</h1>
                </Row>

                <Row className='w-100 justify-content-center align-items-center'>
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

                    <Col>
                        <RegisterForm
                            onSubmit={async (registerForm: RegisterScheme) => {
                                backendAxios
                                    .post<AuthSuccess>("/auth/register", registerForm)
                                    .then((response) => {
                                        if (response.data.user.emailVerified) {
                                            this.props.store.performLogin(
                                                response.data.tokenJwt,
                                                response.data.user
                                            );
                                        } else {
                                            this.redirect();
                                        }
                                    })
                                    .catch((e) => {
                                        this.setState({
                                            ...this.state,
                                            result: resultOfError(e)
                                        });
                                    });
                            }}
                        />
                    </Col>

                    <Col className='d-flex justify-content-center'>
                        <Image
                            className='w-75 h-75'
                            rounded
                            src='https://img.freepik.com/premium-photo/old-people-healthy-lifestyles-gym-fitness-doing-sport-elderly-people-hiking-happy-fitness-relax-trekking-together-health-wellness-sport-active-lifestyle-motivation-with-cardio_771426-7384.jpg'
                        />
                    </Col>
                </Row>
            </div>
        );
    }
}

export default observer(Register);
