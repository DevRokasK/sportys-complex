import { Image, Container, Row, Col } from 'react-bootstrap';
import User from '../../../models/User';

interface IProfileProperties {
    user: User;
}

const ProfileForm = ({ user }: IProfileProperties) => {
    return (
        <Container>
            <Row>
                <Col>
                    <h1>Profile</h1>
                </Col>
            </Row>
            <Row className="justify-content-md-center">
                <Col xs lg="2">
                    <Image src={user.avatarUrl} roundedCircle />
                </Col>
            </Row>
            <Row>
                <Col>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Surname:</strong> {user.surname}</p>
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </Col>
            </Row>
        </Container>
    );
};

export default ProfileForm;