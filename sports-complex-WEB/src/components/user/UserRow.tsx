import { Component } from 'react';
import { CloseButton } from 'react-bootstrap';
import { FaEdit, FaInfo, FaTrash } from 'react-icons/fa';

import { TableCell, TableRow } from '@fluentui/react-components';
import { Dialog, DialogContent, IconButton } from '@mui/material';

import { IUser } from '../../models/user/User';
import DeleteForm from './DeleteForm';
import EditForm from './EditForm';
import ViewForm from './ViewForm';

const actionType = ["view", "edit", "delete", "none"] as const;

type ActionType = (typeof actionType)[number];

type UserRowProperties = {
    user: IUser;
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
            open: false
        };
    }

    handleClose = () => {
        this.setState(() => ({ action: "none", open: false }));
    };

    handleOpen = (action: ActionType) => {
        this.setState(() => ({ action: action, open: true }));
    };

    render() {
        return (
            <>
                <TableRow key={this.props.user.userName}>
                    <TableCell>{this.props.user.firstName}</TableCell>
                    <TableCell>{this.props.user.lastName}</TableCell>
                    <TableCell>{this.props.user.userName}</TableCell>
                    <TableCell>{this.props.user.email}</TableCell>

                    <TableCell>
                        {this.props.user.birthDate
                            ? this.props.user.birthDate.toISOString().substring(0, 10)
                            : "➖"}
                    </TableCell>

                    <TableCell>
                        <button
                            className='bg-accent-primary-hoverable'
                            onClick={() => this.handleOpen("view")}
                        >
                            <FaInfo />
                        </button>
                        &nbsp;
                        <button
                            className='bg-accent-primary-hoverable'
                            onClick={() => this.handleOpen("edit")}
                        >
                            <FaEdit />
                        </button>
                        &nbsp;
                        <button
                            className='bg-accent-primary-hoverable'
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
                                top: "0"
                            }}
                        >
                            <CloseButton />
                        </IconButton>

                        <DialogContent>
                            {(() => {
                                switch (this.state.action) {
                                    case "edit":
                                        return <EditForm user={this.props.user} />;
                                    case "delete":
                                        return <DeleteForm user={this.props.user} />;
                                    case "view":
                                        return <ViewForm user={this.props.user} />;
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
