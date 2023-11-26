import { makeObservable, observable } from 'mobx';

import AuthStore from './AuthStore';
import { ReservationStore } from './ReservationStore';
import { RoomStore } from './RoomStore';
import { UserStore } from './UserStore';

export class RootStore {
    
    @observable public authStore: AuthStore;
    @observable public userStore: UserStore;
    @observable public roomStore: RoomStore;
    @observable public reservationStore: ReservationStore;


    public constructor() {
        makeObservable(this);

        this.authStore = new AuthStore(this);
        this.userStore = new UserStore(this);
        this.roomStore = new RoomStore(this);
        this.reservationStore = new ReservationStore(this);
    }
}
