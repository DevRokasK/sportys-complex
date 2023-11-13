import { observable } from 'mobx';

import { BaseItem } from './BaseItem';

export interface IUser {
    avatarUrl: string;
    birthDate: Date;
    email: string;
    name: string;
    password?: string;
    phoneNumber: string;
    surname: string;
    username: string;
    emailVerified?: boolean;
}

class User extends BaseItem implements IUser {

    @observable public avatarUrl: string;
    @observable public birthDate: Date;
    @observable public email: string;
    @observable public name: string;
    @observable public password?: string;
    @observable public phoneNumber: string;
    @observable public surname: string;
    @observable public username: string;
    @observable public emailVerified?: boolean;

    public constructor(user: IUser) {
        super();

        this.avatarUrl = user.avatarUrl;
        this.birthDate = user.birthDate;
        this.email = user.email;
        this.name = user.name;
        this.password = user.password;
        this.phoneNumber = user.phoneNumber;
        this.surname = user.surname;
        this.username = user.username;
        this.emailVerified = user.emailVerified ?? false;
    }
}

export { User };
export default User;