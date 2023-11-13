import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';

import RegisterForm from '../../components/user/forms/RegisterForm';

class Register extends Component {
    render() {
        return (
            <div className="d-flex flex-column h-100 align-items-center justify-content-around">
                <Row className="w-100 text-center">
                    <h1>Welcome! Hope you find it well here.</h1>
                </Row>

                <Row className="w-100 justify-content-center align-items-center">
                    <Col>
                        <RegisterForm />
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
        );
    }
}

export default Register;
