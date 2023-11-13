import { Component } from 'react';
import { Navigate } from 'react-router-dom';

import AuthContext from '../../components/AuthContext';
import LogoutForm from '../../components/user/forms/LogoutForm';
import AuthorizationLevel from '../../constants/AuthorizeLevel';

type LogoutState = {
    hasLoggedOut: boolean;
    redirectUrl: string;
};

class Logout extends Component<LogoutState, LogoutState> {

    constructor(state: LogoutState) {
        super(state);

        this.state = state;
    }

    render = () => {
        return (
            <AuthContext.Consumer>
                {(context) =>
                    this.state.hasLoggedOut ? (
                        <Navigate to={this.state.redirectUrl} replace/>
                    ) : (
                        <LogoutForm
                            handleCancel={() => history.back()}
                            handleLogout={() => {
                                this.setLoggedOut();

                                context.setAuthenticated(false);

                                context.setAuthorizationLevel(
                                    AuthorizationLevel.None
                                );
                            }}
                        />
                    )
                }
            </AuthContext.Consumer>
        );
    };

    setLoggedOut = () => {
        this.setState((s) => ({ ...s, hasLoggedOut: true }));
    };
}

export default Logout;
