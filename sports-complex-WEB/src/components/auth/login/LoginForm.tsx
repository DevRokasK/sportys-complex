import '../../../assets/css/form.css';

import { Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { NavLink } from 'react-router-dom';

import { zodResolver } from '@hookform/resolvers/zod';

import loginScheme, { LoginScheme } from '../../../models/auth/LoginScheme';

type LoginFormProperties = {
    onSubmit: (request: LoginScheme, resetPassword: () => void) => void;
};

const LoginForm = ({ onSubmit }: LoginFormProperties) => {
    const {
        formState: { errors },
        handleSubmit,
        register,
        resetField
    } = useForm<LoginScheme>({
        mode: "all",
        resolver: zodResolver(loginScheme)
    });

    const wrapSubmitCallback = (form: LoginScheme) => {
        onSubmit(form, () => resetField("password"));
    };

    return (
        <Container>
            <Row>
                <h1>Login</h1>
            </Row>

            <Row>
                <Form className='form-gapped' onSubmit={handleSubmit(wrapSubmitCallback)}>
                    <Form.Group>
                        <Form.Label>Email or Username</Form.Label>

                        <Form.Control
                            type='text'
                            placeholder='Enter email or username'
                            required
                            {...register("emailOrUsername")}
                        />

                        {errors.emailOrUsername && (
                            <Form.Text className='text-danger'>
                                {errors.emailOrUsername.message}
                            </Form.Text>
                        )}
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Password</Form.Label>

                        <Form.Control
                            type='password'
                            placeholder='Enter password'
                            required
                            {...register("password")}
                        />

                        {errors.password && (
                            <Form.Text className='text-danger'>{errors.password.message}</Form.Text>
                        )}
                    </Form.Group>

                    <button className='w-100 bg-accent-primary-hoverable'>Login</button>

                    <NavLink className='w-100 bg-accent-primary-hoverable' to='/page/auth/register'>
                        <button className='w-100 bg-accent-primary-hoverable'>
                            Without account yet? Register
                        </button>
                    </NavLink>
                </Form>
            </Row>
        </Container>
    );
};

export default LoginForm;
