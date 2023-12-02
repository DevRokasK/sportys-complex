import { AxiosInstance } from 'axios';
import { action, computed, makeObservable, observable, runInAction } from 'mobx';

import AuthSuccess from '../models/auth/AuthSuccess';
import { BaseItem } from '../models/BaseItem';
import { IUser } from '../models/user/User';
import backendAxios from '../services/axios';
import { IConfigurationStore } from './ConfigurationStore';

interface IAuthContext {
    /**
     * @returns the JWT token if authenticated, undefined otherwise
     */
    get getJwt(): string | undefined;
    /**
     * @returns the user if authenticated, undefined otherwise
     */
    get getUser(): IUser | undefined;

    /**
     * @returns true if the user is authenticated and an administrator
     */
    get isAdmin(): boolean;

    /**
     * @returns true if the user is authenticated
     */
    get isAuthenticated(): boolean;

    /**
     * @returns true if the user is authenticated and just a client, not an administrator
     */
    get isClient(): boolean;

    /**
     * @returns true if the user is not authenticated
     */
    get isGuest(): boolean;

    /**
     * @param user the user to log in
     * @description Logs in the user, setting the user in the context
     */
    performLogin(tokenJwt: string, user: IUser): void;

    /**
     * @description Logs out the user, removing the user from the context
     */
    performLogout(): void;
}

class AuthContextStore extends BaseItem implements IAuthContext {
    public configurationStore: IConfigurationStore;

    @observable public tokenJwt?: string = undefined;
    @observable public user?: IUser = undefined;

    private interceptors: any[] = [];

    public constructor(configurationStore: IConfigurationStore) {
        super();

        makeObservable(this);

        this.configurationStore = configurationStore;
        this.tokenJwt = localStorage.getItem(this.configurationStore.TOKEN_JWT_ID);

        this.resolveOldSession();
    }

    private assignUserDefaults() {
        if (!this.user) {
            return;
        }

        if (!this.user.avatarUrl) {
            this.user.avatarUrl = `${this.configurationStore.DEFAULT_AVATAR_URL}`;
        }

        if (this.user.client) {
            this.user.client.dateLastLogin = new Date(this.user.client.dateLastLogin);
            this.user.client.dateRegister = new Date(this.user.client.dateRegister);
        }

        if (this.user.dateBirth) {
            this.user.dateBirth = new Date(this.user.dateBirth);
        }
    }

    private assignInterceptors(axios: AxiosInstance): void {
        const interceptorRequest = axios.interceptors.request.use(
            (config) => {
                if (!config.headers.Authorization) {
                    config.headers.Authorization = `Bearer ${this.tokenJwt}`;
                }

                return config;
            },
            (error) => Promise.reject(error)
        );

        const interceptorResponse = axios.interceptors.response.use(
            (response) => response,
            async (error) => {
                if (!error) {
                    return Promise.reject(error);
                }

                const requestOld = error.config;

                if (
                    requestOld.url !== "/auth/refresh" &&
                    error.response?.status === 401 &&
                    !requestOld?.sent
                ) {
                    requestOld.sent = true;

                    await axios
                        .post<string>("/auth/refresh")
                        .then(async (r) => {
                            this.tokenJwt = r.data;
                            requestOld.headers.Authorization = `Bearer ${this.tokenJwt}`;

                            localStorage.setItem(
                                this.configurationStore.TOKEN_JWT_ID,
                                this.tokenJwt
                            );

                            const responseOld = await axios(requestOld);

                            if (responseOld.status === 200) {
                                return responseOld;
                            }

                            return Promise.reject(responseOld);
                        })
                        .catch(() => {});
                }

                return Promise.reject(error);
            }
        );

        this.interceptors.push(interceptorRequest);
        this.interceptors.push(interceptorResponse);
    }

    @computed
    get getJwt(): string | undefined {
        return this.tokenJwt;
    }

    @computed
    get getUser() {
        return this.user;
    }

    @computed
    get isAdmin() {
        return this.user?.administrator && !this.user?.client ? true : false;
    }

    @computed
    get isAuthenticated() {
        return this.user ? true : false;
    }

    @computed
    get isClient() {
        return this.user?.client && !this.user?.administrator ? true : false;
    }

    @computed
    get isGuest() {
        return !this.isAuthenticated;
    }

    @action
    performLogin(tokenJwt: string, user: IUser) {
        if (!tokenJwt) {
            throw new Error("Trying to perform login with token being undefined");
        }

        if (!user) {
            throw new Error("Trying to perform login with user being undefined");
        }

        this.startLoading();

        this.tokenJwt = tokenJwt;
        this.user = user;
        localStorage.setItem(this.configurationStore.TOKEN_JWT_ID, this.tokenJwt);

        this.assignUserDefaults();
        this.assignInterceptors(backendAxios);
        this.endLoading();
    }

    @action
    async performLogout() {
        this.startLoading();

        await backendAxios
            .post("/auth/logout")
            .catch(() => {})
            .finally(() => {
                runInAction(() => {
                    this.tokenJwt = undefined;
                    this.user = undefined;
                    localStorage.removeItem(this.configurationStore.TOKEN_JWT_ID);
                });

                this.unassignInterceptors();
                this.endLoading();
            });
    }

    private async resolveOldSession(): Promise<void> {
        if (!this.tokenJwt) {
            return;
        }

        const onError = () => this.performLogout();

        const onRefresh = (tokenRefresh: string) => {
            runInAction(() => {
                this.tokenJwt = tokenRefresh;
                localStorage[this.configurationStore.TOKEN_JWT_ID] = tokenRefresh;
            });

            backendAxios
                .get<AuthSuccess>("/auth/me")
                .then((r) => onSuccess(r.data))
                .catch(onError);
        };

        const onSuccess = (response: AuthSuccess) => {
            runInAction(() => {
                this.tokenJwt = response.tokenJwt;
                this.user = response.user;

                this.assignUserDefaults();
            });

            this.assignInterceptors(backendAxios);
        };

        this.assignInterceptors(backendAxios);

        backendAxios
            .get<AuthSuccess>("/auth/me")
            .then((r) => onSuccess(r.data))
            .catch((error) => {
                if (error?.status !== 401) {
                    onError();

                    return;
                }

                backendAxios
                    .post<string>("/auth/refresh")
                    .then((r) => onRefresh(r.data))
                    .catch(onError);
            });
    }

    private unassignInterceptors(): void {
        this.interceptors.forEach((interceptor) => {
            backendAxios.interceptors.request.eject(interceptor);
            backendAxios.interceptors.response.eject(interceptor);
        });
    }
}

export { AuthContextStore };
export default AuthContextStore;
export type { IAuthContext };
