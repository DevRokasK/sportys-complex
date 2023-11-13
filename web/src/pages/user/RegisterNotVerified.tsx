import { Component } from 'react';

import EmailValidationResponse from '../../components/user/responses/EmailValidationResponse';

class RegisterNotVerified extends Component {
    render = () => {
        return (
            <div>
                <h1>You have registered, however...!</h1>

                <div className="bg-accent-light rounded p-3 text-wrap">
                    <EmailValidationResponse />
                </div>
            </div>
        );
    };
}

export default RegisterNotVerified;
