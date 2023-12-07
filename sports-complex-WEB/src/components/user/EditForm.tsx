import { Col, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { Divider, Switch } from '@mui/material';

import { IUser } from '../../models/user/User';
import userEditScheme, { UserEditScheme } from '../../models/user/UserEditScheme';
import { toLocalDateString } from '../../services/dateHandler';
import { IConfigurationStore } from '../../stores/ConfigurationStore';

type EditFormProperties = {
    configurationStore: IConfigurationStore;
    onSubmit: (data: UserEditScheme) => void;
    user: IUser;
};

const EditForm = ({ configurationStore, onSubmit, user }: EditFormProperties) => {
    const {
        formState: { errors },
        handleSubmit,
        register
    } = useForm<UserEditScheme>({
        mode: "all",
        resolver: zodResolver(userEditScheme),
        defaultValues: {
            ...user,
            administrator: user.administrator ?? undefined,
            avatarUrl:
                user.avatarUrl === configurationStore.DEFAULT_AVATAR_URL
                    ? undefined
                    : user.avatarUrl,
            client: user.client ?? undefined,
            // because form requires string. making TS happy.
            dateBirth: toLocalDateString(user.dateBirth) as any
        }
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
                            <Form.Label>Email Confirmed</Form.Label>

                            <br />

                            <Switch
                                defaultChecked={user.emailConfirmed}
                                {...register("emailConfirmed")}
                            />

                            {errors.emailConfirmed && (
                                <Form.Text className='text-danger'>
                                    {errors.emailConfirmed.message}
                                </Form.Text>
                            )}
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    <Col>
                        <Form.Group>
                            <Form.Label>Birth Date</Form.Label>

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
                            <Form.Label>Phone</Form.Label>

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
                            <Form.Label>Avatar URL</Form.Label>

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

                <Divider />

                {user.administrator && (
                    <>
                        <Row>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Address</Form.Label>

                                    <Form.Control
                                        type='text'
                                        placeholder='Enter address'
                                        {...register("administrator.address")}
                                    />

                                    {errors.administrator?.address && (
                                        <Form.Text className='text-danger'>
                                            {errors.administrator?.address.message}
                                        </Form.Text>
                                    )}
                                </Form.Group>
                            </Col>

                            <Col>
                                <Form.Group>
                                    <Form.Label>Personal Code</Form.Label>

                                    <Form.Control
                                        type='text'
                                        placeholder='Enter personal code'
                                        {...register("administrator.personalCode")}
                                    />

                                    {errors.administrator?.personalCode && (
                                        <Form.Text className='text-danger'>
                                            {errors.administrator?.personalCode.message}
                                        </Form.Text>
                                    )}
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col>
                                <Form.Group>
                                    <Form.Label>Bank Number</Form.Label>

                                    <Form.Control
                                        type='text'
                                        placeholder='Enter bank number (IBAN)'
                                        {...register("administrator.bankNumber")}
                                    />

                                    {errors.administrator?.bankNumber && (
                                        <Form.Text className='text-danger'>
                                            {errors.administrator?.bankNumber.message}
                                        </Form.Text>
                                    )}
                                </Form.Group>
                            </Col>
                        </Row>
                    </>
                )}

                {user.client && (
                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Blocked</Form.Label>
                                <br />
                                <Switch
                                    defaultChecked={user.client.blocked}
                                    {...register("client.blocked")}
                                />

                                {errors.client?.blocked && (
                                    <Form.Text className='text-danger'>
                                        {errors.client?.blocked.message}
                                    </Form.Text>
                                )}
                            </Form.Group>
                        </Col>

                        <Col>
                            <Form.Group>
                                <Form.Label>Damage Unpaid</Form.Label>

                                <Form.Control
                                    type='number'
                                    placeholder='Enter damage €'
                                    {...register("client.damageUnpaid")}
                                />

                                {errors.client?.damageUnpaid && (
                                    <Form.Text className='text-danger'>
                                        {errors.client?.damageUnpaid.message}
                                    </Form.Text>
                                )}
                            </Form.Group>
                        </Col>
                    </Row>
                )}

                <button className='bg-accent-primary-hoverable' type='submit'>
                    Save Changes
                </button>
            </Form>
        </Container>
    );
};

export default EditForm;
