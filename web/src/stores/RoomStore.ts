import { action, computed, makeObservable, observable } from "mobx";
import { BaseItem } from "../models/BaseItem";
import { RootStore } from "./RootStore";
import { Room } from "../models/Room";

export class RoomStore extends BaseItem {
    public rootStore: RootStore;
    @observable public rooms: Room[] = [];
    @observable public selectedRoom: Room = null;

    public constructor(rootStore: RootStore) {
        super();
        makeObservable(this);
        this.rootStore = rootStore;
    }

    @action
    public init() {
        this.startLoading();
        this.rooms = [];
        this.selectedRoom = null;

        let room = new Room({
            id: 1, name: "pirma patalpa", adress: "gatves g. 24", peopleLimit: 6, pricePerPerson: 10, description: "tai yra pirma patalpa",
            pictureURL: "https://kaunas.kasvyksta.lt/wp-content/uploads/2020/01/lemon-5-scaled.jpg",
            isAccesable: true, isAccesableToDisabled: false, isAdultOnly: false
        }, this.rootStore);
        let room2 = new Room({
            id: 2, name: "antra patalpa", adress: "gatves g. 25", peopleLimit: 10, pricePerPerson: 16, description: "tai yra antra patalpa",
            pictureURL: "https://gymplius.lt/wp-content/uploads/2023/01/Gym-G9.jpg",
            isAccesable: true, isAccesableToDisabled: true, isAdultOnly: false
        }, this.rootStore);
        let room3 = new Room({
            id: 3, name: "trečia patalpa", adress: "gatves g. 26", peopleLimit: 20, pricePerPerson: 8, description: "tai yra trečia patalpa",
            pictureURL: "https://www.lemongym.lt/wp-content/uploads/2023/02/DSC00023-7-scaled.jpg",
            isAccesable: true, isAccesableToDisabled: true, isAdultOnly: true
        }, this.rootStore);

        this.rooms.push(room);
        this.rooms.push(room2);
        this.rooms.push(room3);

        this.endLoading();
    }

    @action
    public selectRoom(room: Room) {
        this.selectedRoom = room;
    }
}