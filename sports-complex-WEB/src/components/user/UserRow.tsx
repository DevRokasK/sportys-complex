import { observer } from 'mobx-react';
import { Component } from 'react';
import { CloseButton } from 'react-bootstrap';
import { FaEdit, FaInfo, FaTrash } from 'react-icons/fa';

import { TableCell, TableRow } from '@fluentui/react-components';
import { Dialog, DialogContent } from '@mui/material';

import Result from '../../models/Result';
import { IUser } from '../../models/user/User';
import { UserEditScheme } from '../../models/user/UserEditScheme';
import { IUserStore } from '../../stores/UserStore';
import DeleteForm from './DeleteForm';
import EditForm from './EditForm';
import ViewForm from './ViewForm';

const actionType = ["view", "edit", "delete", "none"] as const;

type ActionType = (typeof actionType)[number];

type UserRowProperties = {
    user: IUser;
    store: IUserStore;
};

type UserRowState = {
    action: ActionType;
    open: boolean;
    result?: Result;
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
        this.setState(() => ({ action: "none", open: false, result: undefined }));
    };

    handleOpen = (action: ActionType) => {
        this.setState(() => ({ action: action, open: true, result: undefined }));
    };

    render() {
        const unknown = <p className='text-danger'>N/A</p>;

        return (
            <>
                <TableRow key={this.props.user.userName}>
                    <TableCell>{this.props.user.firstName ?? unknown}</TableCell>
                    <TableCell>{this.props.user.lastName ?? unknown}</TableCell>
                    <TableCell>{this.props.user.userName}</TableCell>
                    <TableCell>{this.props.user.email}</TableCell>

                    <TableCell>
                        {this.props.user.dateBirth
                            ? this.props.user.dateBirth.toISOString().substring(0, 10)
                            : unknown}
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
                        <CloseButton
                            onClick={this.handleClose}
                            className='position-absolute top-0 end-0 m-2'
                            style={{
                                zIndex: 999
                            }}
                        />

                        <DialogContent>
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

                            {(() => {
                                switch (this.state.action) {
                                    case "edit":
                                        return (
                                            <EditForm
                                                onSubmit={(editForm: UserEditScheme) => {
                                                    this.props.store
                                                        .edit(this.props.user)
                                                        .then((result) => {
                                                            if (!result) {
                                                                this.handleClose();
                                                            }

                                                            this.setState(() => ({
                                                                ...this.state,
                                                                result: result
                                                            }));
                                                        });
                                                }}
                                                user={this.props.user}
                                            />
                                        );
                                    case "delete":
                                        return (
                                            <DeleteForm
                                                onCancel={this.handleClose}
                                                onDelete={(user) => {
                                                    this.props.store
                                                        .delete(user.id)
                                                        .then((result) => {
                                                            if (!result) {
                                                                this.handleClose();
                                                            }

                                                            this.setState(() => ({
                                                                ...this.state,
                                                                result: result
                                                            }));
                                                        });
                                                }}
                                                user={this.props.user}
                                            />
                                        );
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
    }
}

export default observer(UserRow);
