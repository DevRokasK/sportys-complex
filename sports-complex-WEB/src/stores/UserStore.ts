import { action, makeObservable, observable, runInAction } from 'mobx';

import { BaseItem, IBaseItem } from '../models/BaseItem';
import { Result, resultOfError, resultOfSuccess } from '../models/Result';
import { IUser } from '../models/user/User';
import { UserCreateScheme } from '../models/user/UserCreateScheme';
import { UserEditScheme } from '../models/user/UserEditScheme';
import backendAxios from '../services/Axios';
import { IConfigurationStore } from './ConfigurationStore';

interface IUserStore extends IBaseItem {
    users: IUser[];
    create(user: UserCreateScheme): Promise<Result | undefined>;
    delete(id: number): Promise<Result | undefined>;
    edit(editRequest: UserEditScheme, user: IUser): Promise<Result | undefined>;
    get(id: number): Promise<Result<IUser> | undefined>;
    load(): Promise<void>;
    mapDefaults(user: IUser): IUser;
}

class UserStore extends BaseItem implements IUserStore {
    private configurationStore: IConfigurationStore;

    @observable public users: IUser[];

    public constructor(configurationStore: IConfigurationStore) {
        super();

        this.configurationStore = configurationStore;
        this.users = [];

        makeObservable(this);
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
                return resultOfSuccess(this.mapDefaults(response.data));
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
                    this.users = response.data.map(this.mapDefaults);
                });
            })
            .catch(() => {})
            .finally(() => this.endLoading());
    }

    mapDefaults = (user: IUser): IUser => {
        if (!user) {
            return user;
        }

        user.avatarUrl =
            (user.avatarUrl ?? "") === ""
                ? this.configurationStore.DEFAULT_AVATAR_URL
                : user.avatarUrl;

        if (user.client) {
            user.client.dateLastLogin = new Date(user.client?.dateLastLogin);
            user.client.dateRegister = new Date(user.client?.dateRegister);
        }

        user.dateBirth = new Date(user.dateBirth);

        return user;
    }
}

export { UserStore };
export default UserStore;
export type { IUserStore };
