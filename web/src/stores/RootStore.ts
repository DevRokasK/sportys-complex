import { makeObservable, observable } from "mobx";
import { UserStore } from "./UserStore";
import { RoomStore } from "./RoomStore";
import { createContext } from 'react';

export const RootStoreContext = createContext(null);


export class RootStore {
    // cia visi store'ai ir servisai
    //pvz:
    //@observable public VehiclesStore: VehicleStore;
    @observable public userStore: UserStore;
    @observable public roomStore: RoomStore;

    public constructor() {
        makeObservable(this);
        //visu store'u initialization
        //pvz
        //this.VehiclesStore = new VehicleStore(this);
        this.userStore = new UserStore(this);
        this.roomStore = new RoomStore(this);
    }
}