import { observer } from 'mobx-react';
import { Component } from 'react';

import LoginEmailValidationResponse from '../../components/auth/login/LoginEmailValidationResponse';

class LoginNotVerified extends Component {

    render() {
        return (
            <div>
                <h1>Welcome back! We are glad you are here, however...</h1>

                <div className="bg-accent-light rounded p-3 text-wrap">
                    <LoginEmailValidationResponse />
                </div>
            </div>
        );
    };
}

export default observer(LoginNotVerified);
