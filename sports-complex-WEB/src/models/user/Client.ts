import { observable } from 'mobx';

import { BaseItem } from '../BaseItem';
import { IUser } from './User';

interface IClient {
    blocked: boolean;
    damageUnpaid: number;
    dateLastLogin: Date;
    dateRegister: Date;
    id: number;
    user: IUser;
}

class Client extends BaseItem implements IClient {
    @observable public blocked: boolean;
    @observable public damageUnpaid: number;
    @observable public dateLastLogin: Date;
    @observable public dateRegister: Date;
    @observable public id: number;
    @observable public user: IUser;

    public constructor(client: IClient) {
        super();

        this.blocked = client.blocked;
        this.damageUnpaid = client.damageUnpaid;
        this.dateLastLogin = client.dateLastLogin;
        this.dateRegister = client.dateRegister;
        this.id = client.id;
        this.user = client.user;
    }
}

export type { IClient };
export { Client };
export default Client;
