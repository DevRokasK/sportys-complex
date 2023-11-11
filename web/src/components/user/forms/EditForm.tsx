import { Form, Button, Container, Row } from 'react-bootstrap';
import User from '../../../models/User';

interface IEditFormProperties {
    user: User;
}

const EditForm = ({ user }: IEditFormProperties) => {
    return (
        <Container>
            <Row>
                <Form className="form-gapped">
                    <Form.Group>
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="text" placeholder="Enter name" defaultValue={user.name} />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Surname</Form.Label>
                        <Form.Control type="text" placeholder="Enter surname" defaultValue={user.surname} />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Username</Form.Label>
                        <Form.Control type="text" placeholder="Enter username" defaultValue={user.username} required />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Enter password" />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" defaultValue={user.email} required />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Birth Date</Form.Label>
                        <Form.Control type="date" defaultValue={(user.birthDate ?? new Date()).toISOString().substring(0, 10)} required />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Phone Number</Form.Label>
                        <Form.Control type="tel" placeholder="Enter phone number" defaultValue={user.phoneNumber} />
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Avatar URL</Form.Label>
                        <Form.Control type="url" placeholder="Enter avatar URL" defaultValue={user.avatarUrl} />
                    </Form.Group>

                    <Button variant="primary" type="submit">
                        Save Changes
                    </Button>
                </Form>
            </Row>
        </Container>
    );
};

export default EditForm;