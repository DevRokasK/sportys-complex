import { observer } from 'mobx-react';
import { ChangeEvent, Component } from 'react';
import { CloseButton, Row, Table } from 'react-bootstrap';

import {
    TableBody, TableCell, TableHeader, TableHeaderCell, TableRow
} from '@fluentui/react-components';
import { Dialog, DialogContent, Input } from '@mui/material';

import CreateForm from '../../components/user/CreateForm';
import UserRow from '../../components/user/UserRow';
import Result from '../../models/Result';
import { UserCreateScheme } from '../../models/user/UserCreateScheme';
import { IConfigurationStore } from '../../stores/ConfigurationStore';
import { IUserStore } from '../../stores/UserStore';

type UsersProperties = {
    configurationStore: IConfigurationStore;
    userStore: IUserStore;
};

type UsersState = {
    creating: boolean;
    input: string;
    result?: Result;
};

class Users extends Component<UsersProperties, UsersState> {
    constructor(properties: UsersProperties) {
        super(properties);

        this.state = {
            creating: false,
            input: ""
        };

        this.props.userStore.load();
    }

    changeInput = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.currentTarget.value ?? "";

        this.setState((s) => ({ ...s, input: value }));
    };

    handleClose = () => {
        this.setState((s) => ({ ...s, creating: false }));
    };

    handleOpen = () => {
        this.setState((s) => ({ ...s, creating: true }));
    };

    isSimilar = (a: string) => {
        return a.toLowerCase().includes(this.state.input.trim().toLowerCase());
    };

    render() {
        const values = this.props.userStore.users.filter((u) => this.isSimilar(u.userName));

        return (
            <>
                <Row className='h-25'>
                    <h1>Users</h1>
                </Row>

                <Row className='d-flex h-75 mh-75 w-100 flex-column justify-content-center align-items-center bg-accent-light rounded-1'>
                    {(this.props.userStore.loading && (
                        <div className='d-flex w-75 justify-content-center align-items-center'>
                            <h1>Loading...</h1>
                        </div>
                    )) || (
                            <>
                                <div className='d-flex row w-75'>
                                    <div className='w-25 d-flex flex-row align-items-center bg-accent-primary p-1 rounded-1'>
                                        <Input
                                            className='w-100'
                                            placeholder='🔍 Search username...'
                                            type='text'
                                            onChange={this.changeInput}
                                        />
                                    </div>

                                    <div className='d-flex w-75 justify-content-end'>
                                        <button
                                            className='d-flex w-25 justify-content-center align-items-center bg-accent-primary-hoverable p-1 rounded-1 fw-bold'
                                            onClick={this.handleOpen}
                                        >
                                            📌 Create New
                                        </button>
                                    </div>
                                </div>

                                <Table className='w-75 mt-3' striped bordered hover>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHeaderCell>Role</TableHeaderCell>
                                            <TableHeaderCell>First Name</TableHeaderCell>
                                            <TableHeaderCell>Last Name</TableHeaderCell>
                                            <TableHeaderCell>Username</TableHeaderCell>
                                            <TableHeaderCell>Email</TableHeaderCell>
                                            <TableHeaderCell>Birth Date</TableHeaderCell>
                                            <TableHeaderCell>Actions</TableHeaderCell>
                                        </TableRow>
                                    </TableHeader>

                                    <TableBody>
                                        {values.length > 0 ? (
                                            values.map((user) => (
                                                <UserRow
                                                    configurationStore={this.props.configurationStore}
                                                    key={user.userName}
                                                    user={user}
                                                    userStore={this.props.userStore}
                                                />
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={6}>No users found</TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </>
                        )}
                </Row>

                <Dialog open={this.state.creating} onClose={this.handleClose}>
                    <CloseButton
                        onClick={this.handleClose}
                        className='position-absolute top-0 end-0 m-2'
                        style={{
                            zIndex: 999
                        }}
                    />

                    {this.state.result && (
                        <div className='alert alert-danger' role='alert'>
                            <strong>{this.state.result.message}</strong>

                            {this.state.result.messages?.length > 0 && (
                                <ul>
                                    {this.state.result.messages?.map((error) => (
                                        <li key={error}>{error}</li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}

                    <DialogContent>
                        <CreateForm
                            onSubmit={(form: UserCreateScheme) => {
                                this.props.userStore.create(form).then((result) => {
                                    if (!result) {
                                        this.handleClose();

                                        return;
                                    }

                                    this.setState(() => ({
                                        ...this.state,
                                        result: result
                                    }));
                                });
                            }}
                        />
                    </DialogContent>
                </Dialog>
            </>
        );
    }
}

export default observer(Users);
