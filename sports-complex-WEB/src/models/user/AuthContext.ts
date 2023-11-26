import { action, computed, makeObservable, observable } from 'mobx';

import AuthorizationLevel from '../../constants/AuthorizeLevel';
import { BaseItem } from '../BaseItem';
import { IUser } from './User';

interface IAuthContext {
    /**
     * @returns the user if authenticated, undefined otherwise
     */
    get getUser(): IUser | undefined;

    /**
     * @returns true if the user is authenticated and an administrator
     */
    get isAdmin(): boolean;

    /**
     * @returns true if the user is authenticated
     */
    get isAuthenticated(): boolean;

    /**
     * @returns true if the user is not authenticated
     */
    get isGuest(): boolean;

    /**
     * @returns true if the user is authenticated and just a user, not an administrator
     */
    get isUser(): boolean;

    /**
     * @param user the user to log in
     * @description Logs in the user, setting the user in the context
     */
    performLogin(token: string, user: IUser): void;

    /**
     * @description Logs out the user, removing the user from the context
     */
    performLogout(): void;
}

class AuthContext extends BaseItem implements IAuthContext {
    
    @observable public jwt?: string = undefined;
    @observable public user?: IUser = undefined;

    public constructor() {
        super();

        makeObservable(this);
    }

    @computed
    get getUser() {
        return this.user;
    }

    @computed
    get isAdmin() {
        return this.user ? this.user.authorizationLevel === AuthorizationLevel.Admin : false;
    }

    @computed
    get isAuthenticated() {
        return this.user ? this.user.authorizationLevel !== AuthorizationLevel.None : false;
    }

    @computed
    get isGuest() {
        return this.user ? this.user.authorizationLevel === AuthorizationLevel.None : true;
    }

    @computed
    get isUser() {
        return this.user ? this.user.authorizationLevel === AuthorizationLevel.User : false;
    }

    @action
    performLogin = (token: string, user: IUser) => {
        if (!token) {
            throw new Error("Trying to perform login with token being undefined");
        }

        if (!user) {
            throw new Error("Trying to perform login with user being undefined");
        }

        this.startLoading();

        this.jwt = token;
        this.user = user;

        this.endLoading();
    };

    @action
    performLogout = () => {
        this.startLoading();

        this.jwt = undefined;
        this.user = undefined;

        this.endLoading();
    };
}

export { AuthContext };
export default AuthContext;
export type { IAuthContext };
