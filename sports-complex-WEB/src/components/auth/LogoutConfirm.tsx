import { observer } from 'mobx-react';
import { Component } from 'react';

import { IAuthContextStore } from '../../stores/AuthContextStore';

type LogoutConfirmProperties = {
    store: IAuthContextStore;
};

class LogoutConfirm extends Component<LogoutConfirmProperties> {
    componentDidMount() {
        this.props.store.performLogout();
    }

    render() {
        return <>Logging out...</>;
    }
}

export default observer(LogoutConfirm);
