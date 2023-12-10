import { useState } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { Divider, Switch } from '@mui/material';

import { userCreateScheme, UserCreateScheme } from '../../models/user/UserCreateScheme';

type UserType = "administrator" | "client";

type CreateFormProperties = {
    onSubmit: (form: UserCreateScheme) => void;
};

const CreateForm = ({ onSubmit }: CreateFormProperties) => {
    const [creatingType, setCreatingType] = useState<UserType>("client");

    const toggleType = () => {
        setCreatingType((type) => {
            switch (type) {
                case "administrator":
                    setValue("administrator", undefined);

                    return "client";

                case "client":
                    setValue("client", undefined);

                    return "administrator";
            }
        });
    };

    const {
        formState: { errors },
        handleSubmit,
        register,
        setValue
    } = useForm<UserCreateScheme>({
        mode: "all",
        resolver: zodResolver(userCreateScheme)
    });

    return (
        <Container>
            <Row>
                <h1>Create User</h1>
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

                            <Switch {...register("emailConfirmed")} />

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

                <Row className='d-flex w-100 mt-1 mb-1 flex-row justify-content-center align-items-center'>
                    <Col className='d-flex w-100 justify-content-center align-items-center'>
                        <span className={creatingType === "client" ? "fw-bold" : ""}>Client</span>

                        <Switch defaultChecked={false} onClick={toggleType} />

                        <span className={creatingType === "administrator" ? "fw-bold" : ""}>
                            Administrator
                        </span>
                    </Col>
                </Row>

                <Divider />

                {creatingType === "administrator" && (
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
                                        placeholder='Enter address'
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

                {creatingType === "client" && (
                    <Row>
                        <Col>
                            <Form.Group>
                                <Form.Label>Blocked</Form.Label>
                                <br />
                                <Switch {...register("client.blocked")} />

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

export default CreateForm;
