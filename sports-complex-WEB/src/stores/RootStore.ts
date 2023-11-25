import { makeObservable, observable } from 'mobx';
import { createContext } from 'react';

import { ReservationStore } from './ReservationStore';
import { RoomStore } from './RoomStore';
import { UserStore } from './UserStore';

export const RootStoreContext = createContext(null);

export class RootStore {
    
    @observable public userStore: UserStore;
    @observable public roomStore: RoomStore;
    @observable public reservationStore: ReservationStore;


    public constructor() {
        makeObservable(this);

        this.userStore = new UserStore(this);
        this.roomStore = new RoomStore(this);
        this.reservationStore = new ReservationStore(this);
    }
}
