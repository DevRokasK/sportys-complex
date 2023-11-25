import { action, makeObservable, observable } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import { Reservation } from '../models/Reservation';
import { RootStore } from './RootStore';

export class ReservationStore extends BaseItem {
    public rootStore: RootStore;
    @observable public reservations: Reservation[] = [];

    public constructor(rootStore: RootStore) {
        super();
        makeObservable(this);
        this.rootStore = rootStore;

        this.init();
    }


    @action
    private init() {
        this.startLoading();
        this.reservations = [];

        let reservation1 = new Reservation({
            id: 1,
            name: "Noriu pažaist",
            start: new Date(),
            end: new Date(),
            personCnt: 4,
            price: 10.5,
            status: "patvirtinta",
            request: "Šalto gėrimo",
            room: "Krepšinio aikštelė 1"
        });
        
        let reservation2 = new Reservation({
            id: 2,
            name: "Tingiu žaist",
            start: new Date(),
            end: new Date(),
            personCnt: 2,
            price: 20,
            status: "patvirtinta",
            request: "Gerų emocijų",
            room: "Teniso aikštelė 1"
        });

        let reservation3 = new Reservation({
            id: 3,
            name: "",
            start: new Date(),
            end: new Date(),
            personCnt: 4,
            price: 20,
            status: "patvirtinta",
            request: "",
            room: "Teniso aikštelė 3"
        });

        this.reservations.push(reservation1);
        this.reservations.push(reservation2);
        this.reservations.push(reservation3);

        this.endLoading();
    }
}