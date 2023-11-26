import { action, makeObservable, observable } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import AuthContext, { IAuthContext } from '../models/user/AuthContext';
import { RootStore } from './RootStore';

class AuthStore extends BaseItem {
    
    public rootStore: RootStore;

    @observable public context: IAuthContext = new AuthContext();

    public constructor(rootStore: RootStore) {
        super();

        makeObservable(this);

        this.rootStore = rootStore;
    }

    @action
    performLogin = () => {
        this.startLoading();

        this.context.performLogin("token", this.rootStore.userStore.users[0]);

        this.endLoading();
    };

    @action
    performLogout = () => {
        this.startLoading();

        this.context.performLogout();

        this.endLoading();
    };
}

export default AuthStore;
