import { observer } from 'mobx-react';
import { Component } from 'react';

import RegisterEmailValidationResponse from '../../components/auth/register/RegisterEmailValidationResponse';

class RegisterNotVerified extends Component {
    render() {
        return (
            <div>
                <h1>Welcome! We are glad you are here, however...</h1>

                <div className='bg-accent-light rounded p-3 text-wrap'>
                    <RegisterEmailValidationResponse />
                </div>
            </div>
        );
    }
}

export default observer(RegisterNotVerified);
