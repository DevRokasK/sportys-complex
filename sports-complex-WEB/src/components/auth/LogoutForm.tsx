import { Component } from 'react';
import { Col, Row } from 'react-bootstrap';

import { IUser } from '../../models/user/User';

type LogoutFormProperties = {
    onCancel: () => void;
    onSubmit: () => void;
    user: IUser;
};

class LogoutForm extends Component<LogoutFormProperties> {
    render() {
        return (
            <>
                <Row className='h-25'>
                    <Col>
                        <h1>Are you sure you want to logout?</h1>
                    </Col>
                </Row>

                <div className='h-50 d-flex flex-column justify-content-center'>
                    <Row className='bg-accent-primary h-50 w-100 p-3 rounded'>
                        <Col className='d-flex w-25 h-100 flex-column align-items-center justify-content-center'>
                            <img src={this.props.user.avatarUrl} className='h-100 rounded' />
                        </Col>
                    </Row>

                    <Row className='bg-accent-primary h-50 w-100 p-3 rounded'>
                        <Col className='d-flex w-75 flex-column align-items-center justify-content-center gap-3'>
                            <button
                                autoFocus
                                className='bg-accent-dark-hoverable w-25'
                                onClick={this.props.onCancel}
                            >
                                Cancel
                            </button>

                            <button
                                className='bg-accent-dark-hoverable w-25'
                                onClick={this.props.onSubmit}
                            >
                                Logout
                            </button>
                        </Col>
                    </Row>
                </div>
            </>
        );
    }
}

export default LogoutForm;
