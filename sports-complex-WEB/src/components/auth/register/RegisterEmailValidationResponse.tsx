import { Component } from 'react';

class RegisterEmailValidationResponse extends Component {
    render() {
        return (
            <div className={"text-wrap"}>
                Your account was successfully created. To activate the account and use our services,
                you must confirm your email address. To do so, click on the link you received by
                your registration email.
            </div>
        );
    }
}

export default RegisterEmailValidationResponse;
