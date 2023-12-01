import { observer } from 'mobx-react';
import { Component } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import DeleteForm from '../../components/user/DeleteForm';
import EditForm from '../../components/user/EditForm';
import AuthContextStore from '../../stores/AuthContextStore';
import UserStore from '../../stores/UserStore';
import Profile from './Profile';
import Users from './Users';

type UserPageBootstrapProperties = {
    authContextStore: AuthContextStore;
    userStore: UserStore;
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
                        <>
                            <Route path='/profile' element={<Profile user={user} />} />
                        </>
                    )}

                    {this.props.authContextStore.isAdmin && (
                        <>
                            <Route
                                path='/list'
                                element={<Users store={this.props.userStore} />}
                            />

                            <Route path='/:id/delete' element={<DeleteForm user={user} />} />

                            <Route path='/:id/edit' element={<EditForm user={user} />} />
                        </>
                    )}

                    <Route path='*' element={<Navigate to={"/page/home"} replace={true} />} />
                </Routes>
            </div>
        );
    }
}

export default observer(UserPageBootstrap);
