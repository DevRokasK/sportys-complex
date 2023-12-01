import { observer } from 'mobx-react';
import { ChangeEvent, Component } from 'react';
import { CloseButton, Row, Table } from 'react-bootstrap';

import {
    TableBody, TableCell, TableHeader, TableHeaderCell, TableRow
} from '@fluentui/react-components';
import { Dialog, DialogContent, IconButton, Input } from '@mui/material';

import CreateForm from '../../components/user/CreateForm';
import UserRow from '../../components/user/UserRow';
import UserStore from '../../stores/UserStore';

type UsersProperties = {
    store: UserStore;
};

type UsersState = {
    creatingNew: boolean;
    input: string;
};

class Users extends Component<UsersProperties, UsersState> {
    constructor(properties: UsersProperties) {
        super(properties);

        this.state = {
            creatingNew: false,
            input: ""
        };

        this.props.store.load();
    }

    changeInput = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.currentTarget.value ?? "";

        this.setState((s) => ({ ...s, input: value }));
    };

    closeDialog = () => {
        this.setState((s) => ({ ...s, creatingNew: false }));
    };

    isSimilar = (a: string) => {
        return a.toLowerCase().includes(this.state.input.trim().toLowerCase());
    };

    openDialog = () => {
        this.setState((s) => ({ ...s, creatingNew: true }));
    };

    render() {
        const values = this.props.store.users.filter((u) => this.isSimilar(u.userName));

        return (
            <>
                <Row className='h-25'>
                    <h1>Users</h1>
                </Row>

                <Row className='d-flex h-75 mh-75 w-100 flex-column justify-content-center align-items-center bg-accent-light rounded-1'>
                    {(this.props.store.loading && (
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
                                        onClick={this.openDialog}
                                    >
                                        📌 Create New
                                    </button>
                                </div>
                            </div>

                            <Table className='w-75 mt-3' striped bordered hover>
                                <TableHeader>
                                    <TableRow>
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
                                            <UserRow key={user.userName} user={user} store={this.props.store} />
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

                <Dialog open={this.state.creatingNew} onClose={this.closeDialog}>
                    <IconButton
                        onClick={this.closeDialog}
                        style={{ position: "absolute", right: "0", top: "0" }}
                    >
                        <CloseButton />
                    </IconButton>

                    <DialogContent>
                        <CreateForm />
                    </DialogContent>
                </Dialog>
            </>
        );
    }
}

export default observer(Users);
