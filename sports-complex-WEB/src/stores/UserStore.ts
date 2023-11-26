import { action, makeObservable, observable } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import User, { IUser } from '../models/user/User';
import { RootStore } from './RootStore';

class UserStore extends BaseItem {
    
    public rootStore: RootStore;

    @observable public users: IUser[];

    public constructor(rootStore: RootStore) {
        super();

        makeObservable(this);

        this.rootStore = rootStore;
        this.users = [];
    }

    @action
    public init() {
        this.startLoading();

        this.users.push(
            new User({
                authorizationLevel: 1,
                avatarUrl: "https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50",
                name: "John",
                surname: "Doe",
                username: "johndoe",
                email: "john.doe33@yahoo.co.uk",
                birthDate: new Date("1990-01-01"),
                phoneNumber: "+381 64 123 456",
                id: 1
            })
        );

        this.users.push(
            new User({
                authorizationLevel: 2,
                avatarUrl: "https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50",
                name: "Jane",
                surname: "Doe",
                username: "janedoe",
                email: "jane.doe07@gmail.com",
                birthDate: new Date("2016-05-17"),
                phoneNumber: "+381 64 123 456",
                id: 2
            })
        );

        this.users.push(
            new User({
                authorizationLevel: 2,
                avatarUrl: "https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50",
                name: "John",
                surname: "Smith",
                username: "johnsmith",
                email: "js.2013.ith@it.ru",
                birthDate: new Date("1980-01-01"),
                phoneNumber: "+381 64 123 456",
                id: 3
            })
        );

        this.endLoading();
    }
}

export { UserStore };
export default UserStore;
