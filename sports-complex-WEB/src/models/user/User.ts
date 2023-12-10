import { observable } from 'mobx';

import { BaseItem } from '../BaseItem';
import { IAdministrator } from './Administrator';
import { IClient } from './Client';

interface IUser {
    administrator?: IAdministrator;
    avatarUrl: string;
    dateBirth: Date;
    client?: IClient;
    email: string;
    emailConfirmed?: boolean;
    firstName: string;
    id: number;
    lastName: string;
    phone: string;
    userName: string;
}

class User extends BaseItem implements IUser {
    @observable public administrator?: IAdministrator;
    @observable public avatarUrl: string;
    @observable public dateBirth: Date;
    @observable public client?: IClient;
    @observable public email: string;
    @observable public emailConfirmed?: boolean;
    @observable public firstName: string;
    @observable public id: number;
    @observable public lastName: string;
    @observable public phone: string;
    @observable public userName: string;

    public constructor(user: IUser) {
        super();

        this.administrator = user.administrator;
        this.avatarUrl = user.avatarUrl;
        this.client = user.client;
        this.dateBirth = user.dateBirth;
        this.email = user.email;
        this.emailConfirmed = user.emailConfirmed ?? false;
        this.id = user.id;
        this.firstName = user.firstName;
        this.lastName = user.lastName;
        this.phone = user.phone;
        this.userName = user.userName;
    }
}

export type { IUser };
export { User };
export default User;
