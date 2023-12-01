import { observer } from 'mobx-react';
import { Component } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import AuthContextStore from '../../stores/AuthContextStore';
import Login from '../auth/Login';
import LoginNotVerified from '../auth/LoginNotVerified';
import Logout from '../auth/Logout';
import Register from '../auth/Register';
import RegisterNotVerified from '../auth/RegisterNotVerified';

type AuthPageBootstrapProperties = {
    store: AuthContextStore;
};

class AuthPageBootstrap extends Component<AuthPageBootstrapProperties> {
    constructor(properties: AuthPageBootstrapProperties) {
        super(properties);
    }

    render() {
        return (
            <div className='h-100'>
                <Routes>
                    {(this.props.store.isGuest || !this.props.store.getUser.emailVerified) && (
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

                                <Route path='not-verified' element={<RegisterNotVerified />} />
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

                                <Route path='not-verified' element={<LoginNotVerified />} />
                            </Route>
                        </>
                    )}

                    {this.props.store.isAuthenticated && (
                        <>
                            <Route
                                path='/logout'
                                element={
                                    <Logout
                                        redirectUrl='/page/home'
                                        replace={true}
                                        store={this.props.store}
                                    />
                                }
                            />
                        </>
                    )}

                    <Route path='*' element={<Navigate to={"/page/home"} replace={true} />} />
                </Routes>
            </div>
        );
    }
}

export default observer(AuthPageBootstrap);
