import { Component } from 'react';
import { CloseButton } from 'react-bootstrap';
import { FaEdit, FaInfo, FaTrash } from 'react-icons/fa';

import { TableCell, TableRow } from '@fluentui/react-components';
import { Dialog, DialogContent, IconButton } from '@mui/material';

import User from '../../models/User';
import DeleteForm from './forms/DeleteForm';
import EditForm from './forms/EditForm';
import ViewForm from './forms/ViewForm';

const actionType = ["view", "edit", "delete", "none"] as const;

type ActionType = (typeof actionType)[number];

type UserRowProperties = {
    user: User;
};

type UserRowState = {
    action: ActionType;
    open: boolean;
};

class UserRow extends Component<UserRowProperties, UserRowState> {
    constructor(properties: UserRowProperties) {
        super(properties);

        this.state = {
            action: "none",
            open: false,
        };
    }

    handleClose = () => {
        this.setState((s) => ({ action: "none", open: false }));
    };

    handleOpen = (action: ActionType) => {
        this.setState((s) => ({ action: action, open: true }));
    };

    render = () => {
        return (
            <>
                <TableRow key={this.props.user.username}>
                    <TableCell>{this.props.user.name}</TableCell>
                    <TableCell>{this.props.user.surname}</TableCell>
                    <TableCell>{this.props.user.username}</TableCell>
                    <TableCell>{this.props.user.email}</TableCell>

                    <TableCell>
                        {this.props.user.birthDate
                            ? this.props.user.birthDate
                                  .toISOString()
                                  .substring(0, 10)
                            : "➖"}
                    </TableCell>

                    <TableCell>
                        <button
                            className="bg-accent-primary-hoverable"
                            onClick={() => this.handleOpen("view")}
                        >
                            <FaInfo />
                        </button>
                        &nbsp;
                        <button
                            className="bg-accent-primary-hoverable"
                            onClick={() => this.handleOpen("edit")}
                        >
                            <FaEdit />
                        </button>
                        &nbsp;
                        <button
                            className="bg-accent-primary-hoverable"
                            onClick={() => this.handleOpen("delete")}
                        >
                            <FaTrash />
                        </button>
                    </TableCell>
                </TableRow>

                {this.state.open && (
                    <Dialog open={this.state.open} onClose={this.handleClose}>
                        <IconButton
                            onClick={this.handleClose}
                            style={{
                                position: "absolute",
                                right: "0",
                                top: "0",
                            }}
                        >
                            <CloseButton />
                        </IconButton>

                        <DialogContent>
                            {(() => {
                                switch (this.state.action) {
                                    case "edit":
                                        return (
                                            <EditForm user={this.props.user} />
                                        );
                                    case "delete":
                                        return (
                                            <DeleteForm
                                                user={this.props.user}
                                            />
                                        );
                                    case "view":
                                        return (
                                            <ViewForm user={this.props.user} />
                                        );
                                    default:
                                        return null;
                                }
                            })()}
                        </DialogContent>
                    </Dialog>
                )}
            </>
        );
    };
}

export default UserRow;
