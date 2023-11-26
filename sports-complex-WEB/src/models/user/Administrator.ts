import { observable } from 'mobx';

import { BaseItem } from '../BaseItem';
import User from './User';

interface IAdministrator {
  address: string;
  IBAN: string;
  personCode: string;
  user: User;
}

class Administrator extends BaseItem implements IAdministrator {
    
  @observable public address: string;
  @observable public IBAN: string;
  @observable public personCode: string;
  @observable public user: User;

  public constructor(administrator: IAdministrator) {
    super();

    this.address = administrator.address;
    this.IBAN = administrator.IBAN;
    this.personCode = administrator.personCode;
    this.user = administrator.user;
  }
}

export type { IAdministrator };
export { Administrator };
export default Administrator;
