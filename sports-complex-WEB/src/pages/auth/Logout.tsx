import { observer } from 'mobx-react';
import { Component } from 'react';

import LogoutForm from '../../components/auth/LogoutForm';
import { IAuthContextStore } from '../../stores/AuthContextStore';

type LogoutProperties = {
    store: IAuthContextStore;
};

class Logout extends Component<LogoutProperties> {
    constructor(properties: LogoutProperties) {
        super(properties);

        this.state = {
            result: undefined
        };
    }

    render() {
        return !this.props.store.isAuthenticated ? undefined : (
            <div className='w-100 h-100'>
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
