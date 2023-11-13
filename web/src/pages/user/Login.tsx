import { Component } from 'react';
import { Col, Image, Row } from 'react-bootstrap';

import LoginForm from '../../components/user/forms/LoginForm';

class Login extends Component {
    render() {
        return (
            <div className="d-flex flex-column h-100 align-items-center justify-content-around">
                <Row className="w-100 text-center">
                    <h1>Hey! Looking for reservations?</h1>
                </Row>

                <Row className="w-100 justify-content-center align-items-center">
                    <Col>
                        <LoginForm handleSubmit={() => <div></div>} />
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
        );
    }
}

export default Login;
