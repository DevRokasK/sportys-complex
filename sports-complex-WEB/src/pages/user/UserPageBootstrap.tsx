import { observer } from 'mobx-react';
import { Component } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { IAuthContextStore } from '../../stores/AuthContextStore';
import { IConfigurationStore } from '../../stores/ConfigurationStore';
import { IUserStore } from '../../stores/UserStore';
import Profile from './Profile';
import Users from './Users';

type UserPageBootstrapProperties = {
    authContextStore: IAuthContextStore;
    configurationStore: IConfigurationStore;
    userStore: IUserStore;
};

class UserPageBootstrap extends Component<UserPageBootstrapProperties> {
    constructor(properties: UserPageBootstrapProperties) {
        super(properties);
    }

    render() {
        const user = this.props.authContextStore.getUser;

        return (
            <div className='h-100'>
                <Routes>
                    {this.props.authContextStore.isAuthenticated && (
                        <Route path='/profile' element={<Profile user={user} />} />
                    )}

                    {this.props.authContextStore.isAdmin && (
                        <Route
                            path='/list'
                            element={
                                <Users
                                    configurationStore={this.props.configurationStore}
                                    userStore={this.props.userStore}
                                />
                            }
                        />
                    )}

                    <Route path='*' element={<Navigate to={"/page/home"} replace={true} />} />
                </Routes>
            </div>
        );
    }
}

export default observer(UserPageBootstrap);
