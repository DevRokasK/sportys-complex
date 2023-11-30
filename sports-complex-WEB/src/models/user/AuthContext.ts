import { action, computed, makeObservable, observable } from 'mobx';

import { BaseItem } from '../BaseItem';
import { IUser } from './User';

interface IAuthContext {
    /**
     * @returns the JWT token if authenticated, undefined otherwise
     */
    get getJwt(): string | undefined;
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
     * @returns true if the user is authenticated and just a client, not an administrator
     */
    get isClient(): boolean;

    /**
     * @returns true if the user is not authenticated
     */
    get isGuest(): boolean;

    /**
     * @param user the user to log in
     * @description Logs in the user, setting the user in the context
     */
    performLogin(tokenJwt: string, user: IUser): void;

    /**
     * @description Logs out the user, removing the user from the context
     */
    performLogout(): void;
}

class AuthContext extends BaseItem implements IAuthContext {

    @observable public tokenJwt?: string = undefined;
    @observable public user?: IUser = undefined;

    public constructor() {
        super();

        makeObservable(this);
    }

    get getJwt(): string | undefined {
        return this.tokenJwt;
    }

    @computed
    get getUser() {
        return this.user;
    }

    @computed
    get isAdmin() {
        return this.user?.administrator && !this.user?.client ? true : false;
    }

    @computed
    get isAuthenticated() {
        return this.user ? true : false;
    }

    @computed
    get isClient() {
        return this.user?.client && !this.user?.administrator ? true : false;
    }

    @computed
    get isGuest() {
        return !this.isAuthenticated;
    }

    @action
    performLogin = (tokenJwt: string, user: IUser) => {
        if (!tokenJwt) {
            throw new Error("Trying to perform login with token being undefined");
        }

        if (!user) {
            throw new Error("Trying to perform login with user being undefined");
        }

        this.startLoading();

        this.tokenJwt = tokenJwt;
        this.user = user;

        this.endLoading();
    };

    @action
    performLogout = () => {
        this.startLoading();

        this.tokenJwt = undefined;
        this.user = undefined;

        this.endLoading();
    };
}

export { AuthContext };
export default AuthContext;
export type { IAuthContext };
