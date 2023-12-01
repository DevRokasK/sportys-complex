import { Component } from 'react';
import { Container, Row } from 'react-bootstrap';

import { IUser } from '../../models/user/User';

type DeleteFormProperties = {
    onCancel: () => void;
    onDelete: (user: IUser) => void;
    user: IUser;
};

class DeleteForm extends Component<DeleteFormProperties> {
    render() {
        return (
            <Container>
                <Row>
                    <h1>
                        Delete <span className='fw-bold'>{this.props.user.userName}</span>
                    </h1>
                </Row>

                <Row>
                    <p>Are you sure you want to delete this user?</p>
                </Row>

                <Row className='d-flex flex-row justify-content-between w-100 m-0 p-0'>
                    <button
                        autoFocus
                        className='w-50 bg-accent-primary-hoverable fw-bold'
                        onClick={this.props.onCancel}
                    >
                        🚫 Cancel
                    </button>

                    <button
                        className='w-50 bg-accent-primary-hoverable fw-bold'
                        onClick={() => this.props.onDelete(this.props.user)}
                    >
                        🗑️ Delete
                    </button>
                </Row>
            </Container>
        );
    }
}

export default DeleteForm;
