import { makeObservable, observable } from 'mobx';

import { AuthContextStore, IAuthContext as IAuthContextStore } from './AuthContextStore';
import ConfigurationStore, { IConfigurationStore } from './ConfigurationStore';
import { ReservationStore } from './ReservationStore';
import { RoomStore } from './RoomStore';
import { IUserStore, UserStore } from './UserStore';

export class RootStore {
    @observable public authContextStore: IAuthContextStore;
    public configurationStore: IConfigurationStore;
    @observable public reservationStore: ReservationStore;
    @observable public roomStore: RoomStore;
    @observable public userStore: IUserStore;

    public constructor() {
        makeObservable(this);

        this.configurationStore = new ConfigurationStore();
        this.authContextStore = new AuthContextStore(this.configurationStore);
        this.reservationStore = new ReservationStore(this);
        this.roomStore = new RoomStore(this);
        this.userStore = new UserStore();
    }
}
