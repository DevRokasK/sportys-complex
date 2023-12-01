import '../../../assets/css/form.css';

import { Col, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { NavLink } from 'react-router-dom';

import { zodResolver } from '@hookform/resolvers/zod';

import registerScheme, { RegisterScheme } from '../../../models/auth/RegisterScheme';

type RegisterFormProperties = {
    onSubmit: (registerForm: RegisterScheme) => void;
};

const RegisterForm = ({ onSubmit }: RegisterFormProperties) => {
    const {
        formState: { errors },
        handleSubmit,
        register
    } = useForm<RegisterScheme>({
        mode: "all",
        resolver: zodResolver(registerScheme)
    });

    return (
        <Container>
            <Row>
                <h1>Register</h1>
            </Row>

            <Form className='form-gapped' onSubmit={handleSubmit(onSubmit)}>
                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='firstName'>First Name</Form.Label>

                            <Form.Control
                                type='text'
                                placeholder='Enter name'
                                {...register("firstName")}
                            />

                            {errors.firstName && (
                                <Form.Text className='text-danger'>
                                    {errors.firstName.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>

                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='lastName'>Last Name</Form.Label>

                            <Form.Control
                                type='text'
                                placeholder='Enter last name'
                                {...register("lastName")}
                            />

                            {errors.lastName && (
                                <Form.Text className='text-danger'>
                                    {errors.lastName.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='userName'>Username</Form.Label>

                            <Form.Control
                                type='text'
                                placeholder='Enter username'
                                required
                                {...register("userName")}
                            />

                            {errors.userName && (
                                <Form.Text className='text-danger'>
                                    {errors.userName.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='password'>Password</Form.Label>

                            <Form.Control
                                type='password'
                                placeholder='Enter password'
                                required
                                {...register("password")}
                            />

                            {errors.password && (
                                <Form.Text className='text-danger'>
                                    {errors.password.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>

                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='passwordConfirm'>Confirm Password</Form.Label>

                            <Form.Control
                                type='password'
                                placeholder='Confirm password'
                                required
                                {...register("passwordConfirm")}
                            />

                            {errors.passwordConfirm && (
                                <Form.Text className='text-danger'>
                                    {errors.passwordConfirm.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='email'>Email</Form.Label>

                            <Form.Control
                                type='email'
                                placeholder='Enter email'
                                required
                                {...register("email")}
                            />

                            {errors.email && (
                                <Form.Text className='text-danger'>
                                    {errors.email.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>

                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='dateBirth'>Birth Date</Form.Label>

                            <Form.Control type='date' required {...register("dateBirth")} />

                            {errors.dateBirth && (
                                <Form.Text className='text-danger'>
                                    {errors.dateBirth.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='phone'>Phone</Form.Label>

                            <Form.Control
                                type='tel'
                                placeholder='Enter phone number (+370 6X XXX XXX)'
                                {...register("phone")}
                            />

                            {errors.phone && (
                                <Form.Text className='text-danger'>
                                    {errors.phone.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>

                    <Col>
                        <Form.Group>
                            <Form.Label htmlFor='avatarUrl'>Avatar URL</Form.Label>

                            <Form.Control
                                type='url'
                                placeholder='Enter avatar URL'
                                {...register("avatarUrl")}
                            />

                            {errors.avatarUrl && (
                                <Form.Text className='text-danger'>
                                    {errors.avatarUrl.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>
                </Row>

                <button className='bg-accent-primary-hoverable' type='submit'>
                    Register
                </button>

                <NavLink className='bg-accent-primary-hoverable' to='/page/auth/login'>
                    <button className='w-100 bg-accent-primary-hoverable'>
                        Already registered? Login
                    </button>
                </NavLink>
            </Form>
        </Container>
    );
};

export default RegisterForm;
