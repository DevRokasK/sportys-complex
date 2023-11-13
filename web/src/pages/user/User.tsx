import { Component } from 'react';
import { Route, Routes } from 'react-router-dom';

import AuthContext from '../../components/AuthContext';
import DeleteForm from '../../components/user/forms/DeleteForm';
import EditForm from '../../components/user/forms/EditForm';
import UserStore from '../../stores/UserStore';
import Login from './Login';
import Logout from './Logout';
import Profile from './Profile';
import Register from './Register';

type UserProperties = {
    store: UserStore;
}

class User extends Component<UserProperties> {
    render () {
        return (
            <AuthContext.Consumer>
                {(context) => (    
                    <div className="h-100">
                        <Routes>
                            <Route path="/register" element={<Register />} />
                            <Route path="/login" element={<Login />} />
    
                            <Route
                                path="/profile"
                                element={<Profile />}
                            />
    
                            <Route path="/logout" element={<Logout />} />
    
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
};

export default User;
