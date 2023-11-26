import { observer } from 'mobx-react';
import { Component } from 'react';
import { Navigate } from 'react-router-dom';

import LogoutForm from '../../components/user/forms/LogoutForm';
import AuthStore from '../../stores/AuthStore';

type LogoutProperties = {
    redirectUrl: string;
    replace: boolean;
    store: AuthStore;
};

class Logout extends Component<LogoutProperties> {
    
    constructor(properties: LogoutProperties) {
        super(properties);
    }

    render() {
        return !this.props.store.context.isAuthenticated ? (
            <Navigate to={this.props.redirectUrl} replace={this.props.replace} />
        ) : (
            <LogoutForm
                handleCancel={() => history.back()}
                handleLogout={() => {
                    this.props.store.context.performLogout();
                }}
                user={this.props.store.context.getUser}
            />
        );
    };
}

export default observer(Logout);
