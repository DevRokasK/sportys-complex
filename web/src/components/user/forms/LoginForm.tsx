import '../../../assets/css/form.css';

import { Component } from 'react';
import { Container, Form, Row } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

interface ILoginFormProperties {
    handleSubmit: () => void;
}

class LoginForm extends Component<ILoginFormProperties> {
    render() {
        return (
            <Container>
                <Row>
                    <h1>Login</h1>
                </Row>

                <Row>
                    <Form
                        className="form-gapped"
                        onSubmit={(e) => {
                            e.preventDefault();

                            this.props.handleSubmit();
                        }}
                    >
                        <Form.Group>
                            <Form.Label>Username or Email</Form.Label>

                            <Form.Control
                                type="text"
                                placeholder="Enter username or email"
                                required
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>Password</Form.Label>

                            <Form.Control
                                type="password"
                                placeholder="Enter password"
                                required
                            />
                        </Form.Group>

                        <button className="w-100 bg-accent-primary-hoverable">
                            Login
                        </button>

                        <NavLink
                            className="w-100 bg-accent-primary-hoverable"
                            to="/page/user/register"
                        >
                            <button className="w-100 bg-accent-primary-hoverable">
                                Without account yet? Register
                            </button>
                        </NavLink>
                    </Form>
                </Row>
            </Container>
        );
    }
}

export default LoginForm;
