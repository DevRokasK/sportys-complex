import { ChangeEvent, Component } from 'react';
import { InputGroup, Row, Table } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';

import {
    Input, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow
} from '@fluentui/react-components';
import { Dialog, DialogContent } from '@mui/material';

import DeleteForm from '../../components/user/forms/DeleteForm';
import EditForm from '../../components/user/forms/EditForm';
import User from '../../models/User';
import UserStore from '../../stores/UserStore';

const actionType = ["edit", "delete", "none"] as const;

type ActionType = (typeof actionType)[number];

type UsersProperties = {
    store: UserStore;
};

type UsersState = {
    action: ActionType;
    input: string;
    open: boolean;
    user: User | undefined;
};

class Users extends Component<UsersProperties, UsersState> {
    constructor(properties: UsersProperties) {
        super(properties);

        this.state = {
            action: "none",
            input: "",
            open: false,
            user: undefined,
        };
    }

    changeInput = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.currentTarget.value ?? "";

        this.setState((s) => ({ ...s, input: value }));
    };

    handleOpen = (user: User, action: ActionType) => {
        this.setState((s) => ({
            ...s,
            action: action,
            open: true,
            user: user,
        }));
    };

    handleClose = () => {
        this.setState((s) => ({ ...s, open: false, user: undefined }));
    };

    isSimilar = (a: string) => {
        return a.toLowerCase().includes(this.state.input.trim().toLowerCase());
    };

    render = () => {
        return (
            <>
                <Row className="h-25">
                    <h1>Users</h1>
                </Row>

                <Row className="d-flex h-75 mh-75 w-100 flex-column justify-content-center align-items-center bg-accent-light rounded-1">
                    <div className="w-75">
                        <InputGroup className="w-25 bg-accent-primary p-1 rounded-1">
                            <Input
                                className="w-100"
                                placeholder="Search username..."
                                type="text"
                                onChange={this.changeInput}
                            />
                        </InputGroup>
                    </div>

                    <Table className="w-75 mt-3" striped bordered hover>
                        <TableHeader>
                            <TableRow>
                                <TableHeaderCell>Name</TableHeaderCell>
                                <TableHeaderCell>Surname</TableHeaderCell>
                                <TableHeaderCell>Username</TableHeaderCell>
                                <TableHeaderCell>Email</TableHeaderCell>
                                <TableHeaderCell>Birth Date</TableHeaderCell>
                                <TableHeaderCell>Actions</TableHeaderCell>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {this.props.store.users
                                .filter((u) => this.isSimilar(u.username))
                                .map((user) => (
                                    <TableRow key={user.username}>
                                        <TableCell>{user.name}</TableCell>
                                        <TableCell>{user.surname}</TableCell>
                                        <TableCell>{user.username}</TableCell>
                                        <TableCell>{user.email}</TableCell>

                                        <TableCell>
                                            {user.birthDate
                                                ? user.birthDate
                                                      .toISOString()
                                                      .substring(0, 10)
                                                : "➖"}
                                        </TableCell>

                                        <TableCell>
                                            <button
                                                className="bg-accent-primary-hoverable"
                                                onClick={() =>
                                                    this.handleOpen(
                                                        user,
                                                        "edit"
                                                    )
                                                }
                                            >
                                                <FaEdit />
                                            </button>
                                            &nbsp;
                                            <button
                                                className="bg-accent-primary-hoverable"
                                                onClick={() =>
                                                    this.handleOpen(
                                                        user,
                                                        "delete"
                                                    )
                                                }
                                            >
                                                <FaTrash />
                                            </button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                        </TableBody>
                    </Table>

                    <Dialog
                        open={this.state.open}
                        onClose={() => this.handleClose()}
                    >
                        {this.state.user && (
                            <div className="h-100 w-100 mw-100 h-100 p-3 rounded-1">
                                <DialogContent>
                                    {this.state.action === "edit" ? (
                                        <EditForm user={this.state.user} />
                                    ) : (
                                        <DeleteForm user={this.state.user} />
                                    )}
                                </DialogContent>
                            </div>
                        )}
                    </Dialog>
                </Row>
            </>
        );
    };
}

export default Users;
