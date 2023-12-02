import { observer } from 'mobx-react';
import { Component } from 'react';
import { CloseButton } from 'react-bootstrap';
import { FaEdit, FaInfo, FaTrash } from 'react-icons/fa';

import { TableCell, TableRow } from '@fluentui/react-components';
import { Dialog, DialogContent } from '@mui/material';

import Result from '../../models/Result';
import { IUser } from '../../models/user/User';
import { UserEditScheme } from '../../models/user/UserEditScheme';
import { IConfigurationStore } from '../../stores/ConfigurationStore';
import { IUserStore } from '../../stores/UserStore';
import DeleteForm from './DeleteForm';
import EditForm from './EditForm';
import ViewForm from './ViewForm';

const actionType = ["view", "edit", "delete", "none"] as const;

type ActionType = (typeof actionType)[number];

type UserRowProperties = {
    configurationStore: IConfigurationStore;
    user: IUser;
    userStore: IUserStore;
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
        const user = this.props.user;
        const unknown = <span className='text-danger'>N/A</span>;

        return (
            <>
                <TableRow key={user.userName}>
                    <TableCell>
                        {user.client ? "🧑 Client" : user.administrator ? "🎩 Administrator" : unknown}
                    </TableCell>
                    <TableCell>{user.firstName?.length > 0 ? user.firstName : unknown}</TableCell>
                    <TableCell>{user.lastName?.length > 0 ? user.lastName : unknown}</TableCell>
                    <TableCell>{user.userName}</TableCell>
                    <TableCell>{user.email}</TableCell>

                    <TableCell>
                        {user.dateBirth ? user.dateBirth.toLocaleDateString() : unknown}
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
                                                configurationStore={this.props.configurationStore}
                                                onSubmit={(editForm: UserEditScheme) => {
                                                    this.props.userStore
                                                        .edit(editForm, this.props.user)
                                                        .then((result) => {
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
                                                user={this.props.user}
                                            />
                                        );
                                    case "delete":
                                        return (
                                            <DeleteForm
                                                onCancel={this.handleClose}
                                                onDelete={(user) => {
                                                    this.props.userStore
                                                        .delete(user.id)
                                                        .then((result) => {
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
