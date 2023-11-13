import { Component } from 'react';
import { Outlet, Route, Routes } from 'react-router-dom';

import AuthContext from '../../components/AuthContext';
import DeleteForm from '../../components/user/forms/DeleteForm';
import EditForm from '../../components/user/forms/EditForm';
import UserStore from '../../stores/UserStore';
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
    render() {
        return (
            <AuthContext.Consumer>
                {(context) => (
                    <div className="h-100">
                        <Routes>
                            <Route path="register" element={<Outlet />}>
                                <Route index element={<Register redirectUrl='not-verified' hasRegistered={false} />} />
                                <Route
                                    path="not-verified"
                                    element={<RegisterNotVerified />}
                                />
                            </Route>

                            <Route path="login" element={<Outlet />}>
                                <Route index element={<Login redirectUrl='not-verified' hasLoggedIn={false} />} />
                                <Route
                                    path="not-verified"
                                    element={<LoginNotVerified />}
                                />
                            </Route>

                            <Route path="/profile" element={<Profile />} />

                            <Route path="/logout" element={<Logout redirectUrl='/page/home' hasLoggedOut={false} />} />

                            <Route path="/list" element={<Users store={this.props.store} />} />

                            <Route
                                path="/:id/delete"
                                element={<DeleteForm user={context.user} />}
                            />

                            <Route
                                path="/:id/edit"
                                element={<EditForm user={context.user} />}
                            />
                        </Routes>
                    </div>
                )}
            </AuthContext.Consumer>
        );
    }
}

export default UserLayout;
