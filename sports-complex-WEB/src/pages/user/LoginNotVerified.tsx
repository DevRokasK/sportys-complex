import { Component } from 'react';

import EmailNotValidatedResponse from '../../components/user/responses/EmailNotValidatedResponse';

class LoginNotVerified extends Component {
    render = () => {
        return (
            <div>
                <h1>You have logged in, however...!</h1>

                <div className="bg-accent-light rounded p-3 text-wrap">
                    <EmailNotValidatedResponse />
                </div>
            </div>
        );
    };
}

export default LoginNotVerified;
