import { Col, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { IUser } from '../../models/user/User';
import userEditScheme, { UserEditScheme } from '../../models/user/UserEditScheme';

type EditFormProperties = {
    onSubmit: (data: UserEditScheme) => void;
    user: IUser;
};

const EditForm = ({ onSubmit, user }: EditFormProperties) => {
    const {
        formState: { errors },
        handleSubmit,
        register
    } = useForm<UserEditScheme>({
        mode: "all",
        resolver: zodResolver(userEditScheme)
    });

    return (
        <Container>
            <Row>
                <h1>Edit User</h1>
            </Row>

            <Form className='form-gapped' onSubmit={handleSubmit(onSubmit)}>
                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label>First Name</Form.Label>

                            <Form.Control
                                type='text'
                                placeholder='Enter first name'
                                defaultValue={user.firstName}
                                required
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
                            <Form.Label>Last Name</Form.Label>

                            <Form.Control
                                type='text'
                                placeholder='Enter last name'
                                defaultValue={user.lastName}
                                required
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
                            <Form.Label>Username</Form.Label>

                            <Form.Control
                                type='text'
                                placeholder='Enter username'
                                defaultValue={user.userName}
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
                            <Form.Label>Password</Form.Label>

                            <Form.Control
                                type='password'
                                placeholder='Enter password'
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
                            <Form.Label>Confirm Password</Form.Label>

                            <Form.Control
                                type='password'
                                placeholder='Confirm password'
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
                            <Form.Label>Email</Form.Label>

                            <Form.Control
                                type='email'
                                placeholder='Enter email'
                                defaultValue={user.email}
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
                            <Form.Label>Birth Date</Form.Label>

                            <Form.Control
                                type='date'
                                defaultValue={user.dateBirth.toISOString().substring(0, 10)}
                                required
                                {...register("dateBirth")}
                            />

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
                            <Form.Label>Phone</Form.Label>

                            <Form.Control
                                type='tel'
                                placeholder='Enter phone number (+370 6X XXX XXX)'
                                defaultValue={user.phone}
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
                            <Form.Label>Avatar URL</Form.Label>

                            <Form.Control
                                type='url'
                                placeholder='Enter avatar URL'
                                defaultValue={user.avatarUrl}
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
                    Save Changes
                </button>
            </Form>
        </Container>
    );
};

export default EditForm;
