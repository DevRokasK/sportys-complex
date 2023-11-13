import { createContext } from 'react';

import AuthorizationLevel from '../constants/AuthorizeLevel';
import User from '../models/User';

interface IAuthContext {
    authorizationLevel: AuthorizationLevel;
    isAuthenticated: boolean;
    setAuthorizationLevel: (value: AuthorizationLevel) => void;
    setAuthenticated: (value: boolean) => void;
    user?: User;
}

const AuthContext = createContext<IAuthContext>({
    authorizationLevel: AuthorizationLevel.None,
    isAuthenticated: false,
    setAuthorizationLevel: () => {},
    setAuthenticated: () => {},
    user: undefined
});

export default AuthContext;