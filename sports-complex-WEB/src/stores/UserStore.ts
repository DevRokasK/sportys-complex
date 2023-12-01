import { action, makeObservable, observable, runInAction } from 'mobx';

import backendAxios from '../api/axios';
import { BaseItem } from '../models/BaseItem';
import { Result, resultOfError } from '../models/Result';
import { IUser } from '../models/user/User';

interface IUserStore {
    users: IUser[];
    create(user: IUser): Promise<Result | undefined>;
    delete(id: number): Promise<Result | undefined>;
    edit(user: IUser): Promise<Result | undefined>;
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
    public async create(user: IUser): Promise<Result | undefined> {
        return await backendAxios
            .post<IUser>("/users", user)
            .then((response) => {
                runInAction(() => {
                    this.users.push({
                        ...user,
                        id: response.data.id
                    });
                });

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
    public async edit(user: IUser): Promise<Result | undefined> {
        return await backendAxios
            .put(`/users/${user.id}`, user)
            .then(() => {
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
    public async load(): Promise<void> {
        this.startLoading();

        await backendAxios
            .get<IUser[]>("/users")
            .then((response) => {
                runInAction(() => {
                    this.users = response.data.map((u) => ({
                        ...u,
                        dateBirth: new Date(u.dateBirth)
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
