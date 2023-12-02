import { action, makeObservable, observable, runInAction } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import { Result, resultOfError, resultOfSuccess } from '../models/Result';
import { IUser } from '../models/user/User';
import { UserCreateScheme } from '../models/user/UserCreateScheme';
import { UserEditScheme } from '../models/user/UserEditScheme';
import backendAxios from '../services/axios';

interface IUserStore {
    users: IUser[];
    create(user: IUser): Promise<Result | undefined>;
    delete(id: number): Promise<Result | undefined>;
    edit(editRequest: UserEditScheme, user: IUser): Promise<Result | undefined>;
    get(id: number): Promise<Result<IUser> | undefined>;
    load(): Promise<void>;
}

class UserStore extends BaseItem implements IUserStore {
    @observable public users: IUser[];

    public constructor() {
        super();

        makeObservable(this);

        this.users = [];
    }

    @action
    public async create(user: UserCreateScheme): Promise<Result | undefined> {
        return await backendAxios
            .post<number>("/users", user)
            .then(async (response) => {
                const userNew = await this.get(response.data);

                if (userNew.success) {
                    runInAction(() => {
                        this.users.push(userNew.value);
                    });
                }

                return undefined;
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }

    @action
    public async delete(id: number): Promise<Result | undefined> {
        return await backendAxios
            .delete(`/users/${id}`)
            .then(() => {
                runInAction(() => {
                    this.users = this.users.filter((u) => u.id !== id);
                });

                return undefined;
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }

    @action
    public async edit(editRequest: UserEditScheme, user: IUser): Promise<Result | undefined> {
        if (!editRequest.id) {
            editRequest.id = user.id;
        } else if (editRequest.id !== user.id) {
            throw new Error("User id mismatch");
        }

        return await backendAxios
            .put(`/users/${user.id}`, editRequest)
            .then(async () => {
                const userNew = await this.get(user.id);

                if (userNew.success) {
                    user = userNew.value;
                }

                runInAction(() => {
                    const index = this.users.findIndex((u) => u.id === user.id);

                    if (index == -1) {
                        return;
                    }

                    this.users[index] = user;
                });

                return undefined;
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }

    @action
    public async get(id: number): Promise<Result<IUser> | undefined> {
        return await backendAxios
            .get<IUser>(`/users/${id}`)
            .then((response) => {
                return resultOfSuccess({
                    ...response.data,
                    dateBirth: new Date(response.data.dateBirth),
                    client: !response.data.client
                        ? undefined
                        : {
                              ...response.data.client,
                              dateLastLogin: new Date(response.data.client.dateLastLogin),
                              dateRegister: new Date(response.data.client.dateRegister)
                          }
                });
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }

    @action
    public async load(): Promise<void> {
        this.startLoading();

        await backendAxios
            .get<IUser[]>("/users")
            .then((response) => {
                runInAction(() => {
                    this.users = response.data.map((u) => ({
                        ...u,
                        dateBirth: new Date(u.dateBirth),
                        client: !u.client
                            ? undefined
                            : {
                                  ...u.client,
                                  dateLastLogin: new Date(u.client.dateLastLogin),
                                  dateRegister: new Date(u.client.dateRegister)
                              }
                    }));
                });
            })
            .catch(() => {});

        this.endLoading();
    }
}

export { UserStore };
export default UserStore;
export type { IUserStore };
