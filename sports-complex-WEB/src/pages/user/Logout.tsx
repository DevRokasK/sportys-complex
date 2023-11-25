import { Component } from 'react';
import { Navigate } from 'react-router-dom';

import AuthContext from '../../components/AuthContext';
import LogoutForm from '../../components/user/forms/LogoutForm';
import AuthorizationLevel from '../../constants/AuthorizeLevel';

type LogoutProperties = {
    redirectUrl: string;
    replace: boolean;
};

type LogoutState = {
    hasLoggedOut: boolean;
};

class Logout extends Component<LogoutProperties, LogoutState> {
    constructor(properties: LogoutProperties) {
        super(properties);

        this.state = {
            hasLoggedOut: false,
        };
    }

    render = () => {
        return (
            <AuthContext.Consumer>
                {(context) =>
                    this.state.hasLoggedOut ? (
                        <Navigate
                            to={this.props.redirectUrl}
                            replace={this.props.replace}
                        />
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
