import { observer } from 'mobx-react';
import { Component } from 'react';

import backendAxios from '../../../services/Axios';

type LoginEmailValidationResponseProperties = {
    id: number;
};

type LoginEmailValidationResponseState = {
    sent: boolean;
};

class LoginEmailValidationResponse extends Component<LoginEmailValidationResponseProperties> {
    state: LoginEmailValidationResponseState = {
        sent: false
    };

    sendConfirmationLink = async () => {
        await backendAxios
            .post(`/auth/${this.props.id}/sendEmailConfirmation`)
            .then((response) => {
                this.setState({ sent: true });
            })
            .catch(() => {});
    };

    render() {
        return (
            <>
                {this.state.sent ? (
                    <div className={"text-wrap"}>
                        New email address confirmation request has been sent to your email. To use
                        our services, you must confirm your email address. To do so, click on the
                        link you received by your email.
                    </div>
                ) : (
                    <>
                        <div className={"text-wrap"}>
                            To use our services, you must confirm your email address. To do so,
                            click on the link you received by email during registration. Or you can
                            resend the confirmation link below.
                        </div>

                        <button
                            type='button'
                            className='bg-accent-primary-hoverable mt-3'
                            onClick={() => this.sendConfirmationLink()}
                        >
                            Resend Confirmation Link
                        </button>
                    </>
                )}
            </>
        );
    }
}

export default observer(LoginEmailValidationResponse);
