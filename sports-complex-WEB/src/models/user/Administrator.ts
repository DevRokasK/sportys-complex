import { observable } from 'mobx';

import { BaseItem } from '../BaseItem';
import { IUser } from './User';

interface IAdministrator {
    address: string;
    bankNumber: string;
    id: number;
    personalCode: string;
    user: IUser;
}

class Administrator extends BaseItem implements IAdministrator {
    @observable public address: string;
    @observable public bankNumber: string;
    @observable public id: number;
    @observable public personalCode: string;
    @observable public user: IUser;

    public constructor(administrator: IAdministrator) {
        super();

        this.address = administrator.address;
        this.bankNumber = administrator.bankNumber;
        this.id = administrator.id;
        this.personalCode = administrator.personalCode;
        this.user = administrator.user;
    }
}

export type { IAdministrator };
export { Administrator };
export default Administrator;
