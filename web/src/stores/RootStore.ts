import { makeObservable, observable } from "mobx";
import { UserStore } from "./UserStore";

export class RootStore {
    // cia visi store'ai ir servisai
    //pvz:
    //@observable public VehiclesStore: VehicleStore;
    @observable public userStore: UserStore;

    public constructor() {
        makeObservable(this);
        //visu store'u initialization
        //pvz
        //this.VehiclesStore = new VehicleStore(this);
        this.userStore = new UserStore(this);
    }
}