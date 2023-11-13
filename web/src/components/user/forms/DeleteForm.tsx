import { Component } from 'react';
import { Container, Row } from 'react-bootstrap';

import User from '../../../models/User';

type DeleteFormProperties = {
    user: User;
};

class DeleteForm extends Component<DeleteFormProperties> {
    render = () => {
        const handleDelete = () => {};

        const handleCancel = () => {};

        return (
            <Container>
                <Row>
                    <h1>Delete <span className="fw-bold">{this.props.user.username}</span></h1>
                </Row>

                <Row>
                    <p>Are you sure you want to delete this user?</p>
                </Row>

                <Row className="d-flex flex-row w-100">
                    <button
                        autoFocus
                        className="w-50 bg-accent-primary-hoverable"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                    
                    <button
                        className="w-50 bg-accent-primary-hoverable"
                        onClick={handleDelete}
                    >
                        Delete
                    </button>
                </Row>
            </Container>
        );
    };
}

export default DeleteForm;
