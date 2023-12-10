import { observer } from 'mobx-react';
import { Component } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import LogoutConfirm from '../../components/auth/LogoutConfirm';
import { IAuthContextStore } from '../../stores/AuthContextStore';
import Login from '../auth/Login';
import LoginNotVerified from '../auth/LoginNotVerified';
import Logout from '../auth/Logout';
import Register from '../auth/Register';
import RegisterNotVerified from '../auth/RegisterNotVerified';

type AuthPageBootstrapProperties = {
    store: IAuthContextStore;
};

class AuthPageBootstrap extends Component<AuthPageBootstrapProperties> {
    constructor(properties: AuthPageBootstrapProperties) {
        super(properties);
    }

    render() {
        return (
            <div className='h-100'>
                <Routes>
                    {(this.props.store.isGuest || !this.props.store.getUser.emailConfirmed) && (
                        <>
                            <Route path='register' element={<Outlet />}>
                                <Route
                                    index
                                    element={
                                        <Register
                                            redirectUrl='not-verified'
                                            replace={false}
                                            store={this.props.store}
                                        />
                                    }
                                />

                                {!this.props.store.getUser?.emailConfirmed && (
                                    <Route path='not-verified' element={<RegisterNotVerified />} />
                                )}
                            </Route>

                            <Route path='login' element={<Outlet />}>
                                <Route
                                    index
                                    element={
                                        <Login
                                            redirectUrl='not-verified'
                                            replace={false}
                                            store={this.props.store}
                                        />
                                    }
                                />

                                {!this.props.store.getUser?.emailConfirmed && (
                                    <Route
                                        path='not-verified'
                                        element={
                                            <LoginNotVerified id={this.props.store.getUser?.id} />
                                        }
                                    />
                                )}
                            </Route>
                        </>
                    )}

                    {(this.props.store.isAuthenticated && (
                        <>
                            <Route path='/logout' element={<Logout store={this.props.store} />} />

                            <Route
                                path='/logout/confirm'
                                element={<LogoutConfirm store={this.props.store} />}
                            />
                        </>
                    )) || (
                        <Route
                            path='*'
                            element={<Navigate to={"/page/auth/login"} replace={true} />}
                        />
                    )}

                    <Route path='*' element={<Navigate to={"/page/home"} replace={true} />} />
                </Routes>
            </div>
        );
    }
}

export default observer(AuthPageBootstrap);
