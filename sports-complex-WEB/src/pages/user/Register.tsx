import { observer } from 'mobx-react';
import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';
import { Navigate } from 'react-router-dom';

import RegisterForm from '../../components/user/forms/RegisterForm';
import AuthStore from '../../stores/AuthStore';
import UserStore from '../../stores/UserStore';

type RegisterProperties = {
    redirectUrl: string;
    replace: boolean;
    store: AuthStore;
};

class Register extends Component<RegisterProperties> {
    
    private userStore: UserStore;

    constructor(properties: RegisterProperties) {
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
                    <h1>Welcome! Hope you find it well here.</h1>
                </Row>

                <Row className='w-100 justify-content-center align-items-center'>
                    <Col>
                        <RegisterForm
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
                            src='https://img.freepik.com/premium-photo/old-people-healthy-lifestyles-gym-fitness-doing-sport-elderly-people-hiking-happy-fitness-relax-trekking-together-health-wellness-sport-active-lifestyle-motivation-with-cardio_771426-7384.jpg'
                        />
                    </Col>
                </Row>
            </div>
        );
    }
}

export default observer(Register);
