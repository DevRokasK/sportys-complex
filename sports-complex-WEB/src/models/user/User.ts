import { observable } from 'mobx';

import AuthorizationLevel from '../../constants/AuthorizeLevel';
import { BaseItem } from '../BaseItem';

interface IUser {
  authorizationLevel: AuthorizationLevel;
  avatarUrl: string;
  birthDate: Date;
  email: string;
  emailVerified?: boolean;
  id: number;
  name: string;
  password?: string;
  phoneNumber: string;
  surname: string;
  username: string;
}

class User extends BaseItem implements IUser {

  @observable public authorizationLevel: AuthorizationLevel;
  @observable public avatarUrl: string;
  @observable public birthDate: Date;
  @observable public email: string;
  @observable public emailVerified?: boolean;
  @observable public id: number;
  @observable public name: string;
  @observable public password?: string;
  @observable public phoneNumber: string;
  @observable public surname: string;
  @observable public username: string;

  public constructor(user: IUser) {
    super();

    this.authorizationLevel = user.authorizationLevel;
    this.avatarUrl = user.avatarUrl;
    this.birthDate = user.birthDate;
    this.email = user.email;
    this.emailVerified = user.emailVerified ?? false;
    this.id = user.id;
    this.name = user.name;
    this.password = user.password;
    this.phoneNumber = user.phoneNumber;
    this.surname = user.surname;
    this.username = user.username;
  }
}

export type { IUser };
export { User };
export default User;
