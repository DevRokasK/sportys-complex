import { Button, Col, Container, Row } from "react-bootstrap";
import User from '../../../models/User';

interface IDeleteFormProperties {
    user: User;
}

const DeleteForm = ({ user }: IDeleteFormProperties) => {
    const handleDelete = () => { };

    const handleCancel = () => { };

    return (
        <Container>
            <Row>
                <h1>Delete `{user.username}`</h1>
            </Row>
            <Row>
                <p>Are you sure you want to delete this user?</p>
            </Row>
            <Row className="w-50">
                <Col>
                    <Button autoFocus className="w-100" variant="secondary" onClick={handleCancel}>
                        No
                    </Button>
                </Col>

                <Col>
                    <Button className="w-100" variant="primary" onClick={handleDelete}>
                        Yes
                    </Button>
                </Col>
            </Row>
        </Container>
    );
};

export default DeleteForm;