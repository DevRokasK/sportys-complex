import { observer } from 'mobx-react';
import { Component } from 'react';
import { Outlet, Route, Routes } from 'react-router-dom';

import DeleteForm from '../../components/user/forms/DeleteForm';
import EditForm from '../../components/user/forms/EditForm';
import AuthStore from '../../stores/AuthStore';
import UserStore from '../../stores/UserStore';
import NotFound from '../NotFound';
import Login from './Login';
import LoginNotVerified from './LoginNotVerified';
import Logout from './Logout';
import Profile from './Profile';
import Register from './Register';
import RegisterNotVerified from './RegisterNotVerified';
import Users from './Users';

type UserProperties = {
    store: UserStore;
};

class UserLayout extends Component<UserProperties> {
    private authStore: AuthStore;

    constructor(properties: UserProperties) {
        super(properties);

        this.authStore = this.props.store.rootStore.authStore;
    }

    render() {
        const user = this.authStore.context.getUser;

        return (
            <div className='h-100'>
                <Routes>
                    {(this.authStore.context.isGuest ||
                        !this.authStore.context.getUser.emailVerified) && (
                        <>
                            <Route path='register' element={<Outlet />}>
                                <Route
                                    index
                                    element={
                                        <Register
                                            redirectUrl='not-verified'
                                            replace={false}
                                            store={this.authStore}
                                        />
                                    }
                                />

                                <Route path='not-verified' element={<RegisterNotVerified />} />
                            </Route>

                            <Route path='login' element={<Outlet />}>
                                <Route
                                    index
                                    element={
                                        <Login
                                            redirectUrl='not-verified'
                                            replace={false}
                                            store={this.authStore}
                                        />
                                    }
                                />

                                <Route path='not-verified' element={<LoginNotVerified />} />
                            </Route>
                        </>
                    )}

                    {this.authStore.context.isAuthenticated && (
                        <>
                            <Route path='/profile' element={<Profile user={user} />} />

                            <Route
                                path='/logout'
                                element={
                                    <Logout
                                        redirectUrl='/page/home'
                                        replace={true}
                                        store={this.authStore}
                                    />
                                }
                            />
                        </>
                    )}

                    {this.authStore.context.isAdmin && (
                        <>
                            <Route path='/list' element={<Users store={this.props.store} />} />

                            <Route path='/:id/delete' element={<DeleteForm user={user} />} />

                            <Route path='/:id/edit' element={<EditForm user={user} />} />
                        </>
                    )}

                    <Route path='*' element={<NotFound />} />
                </Routes>
            </div>
        );
    }
}

export default observer(UserLayout);
