import { observer } from 'mobx-react';
import { Component } from 'react';
import { Navigate } from 'react-router-dom';

import LogoutForm from '../../components/auth/LogoutForm';
import AuthContextStore from '../../stores/AuthContextStore';

type LogoutProperties = {
    redirectUrl: string;
    replace: boolean;
    store: AuthContextStore;
};

class Logout extends Component<LogoutProperties> {
    constructor(properties: LogoutProperties) {
        super(properties);

        this.state = {
            result: undefined
        };
    }

    render() {
        return !this.props.store.isAuthenticated ? (
            <Navigate to={this.props.redirectUrl} replace={this.props.replace} />
        ) : (
            <div>
                <LogoutForm
                    onCancel={() => history.back()}
                    onSubmit={() => {
                        this.props.store.performLogout();
                    }}
                    user={this.props.store.getUser}
                />
            </div>
        );
    }
}

export default observer(Logout);
