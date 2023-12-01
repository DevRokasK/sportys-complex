import { action, makeObservable, observable } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import { IUser } from '../models/user/User';

class UserStore extends BaseItem {
    @observable public users: IUser[];

    public constructor() {
        super();

        makeObservable(this);

        this.users = [];
    }

    @action
    public async init() {
        this.startLoading();

        // const response = await this.rootStore.axios.get<IUser[]>('/users');

        // if (response.status === 200) {
        //     this.users = response.data;
        // }

        this.endLoading();
    }
}

export { UserStore };
export default UserStore;
