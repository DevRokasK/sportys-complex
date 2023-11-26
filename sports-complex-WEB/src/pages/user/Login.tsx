import { observer } from 'mobx-react';
import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';

import LoginForm from '../../components/user/forms/LoginForm';
import AuthStore from '../../stores/AuthStore';
import UserStore from '../../stores/UserStore';

type LoginProperties = {
    redirectUrl: string;
    replace: boolean;
    store: AuthStore;
};

class Login extends Component<LoginProperties> {

    private userStore: UserStore;

    constructor(properties: LoginProperties) {
        super(properties);

        this.userStore = this.props.store.rootStore.userStore;
        this.userStore.init();
    }

    render() {
        return this.props.store.context.isAuthenticated ? (
            <Navigate to={this.props.redirectUrl} replace={this.props.replace} />
        ) : this.userStore.loading ? (
            <h1 className='text-center'>Loading...</h1>
        ) : (
            <div className='d-flex flex-column h-100 align-items-center justify-content-around'>
                <Row className='w-100 text-center'>
                    <h1>Hey! Looking for reservations?</h1>
                </Row>

                <Row className='w-100 justify-content-center align-items-center'>
                    <Col>
                        <LoginForm
                            handleSubmit={() => {
                                this.props.store.context.performLogin(
                                    "testJwtToken",
                                    this.userStore.users[0]
                                );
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
