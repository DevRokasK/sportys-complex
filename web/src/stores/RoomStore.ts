//RoomStore.ts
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

        this.init();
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
        let room4 = new Room({
            id: 4, name: "ketvirta patalpa", adress: "gatves g. 27", peopleLimit: 6, pricePerPerson: 10, description: "tai yra ketvirta patalpa",
            pictureURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIwVbGXzVoEGdxMwzgcVt6rEhn6wmol-0eDA&usqp=CAU",
            isAccesable: true, isAccesableToDisabled: false, isAdultOnly: false
        }, this.rootStore);
        let room5 = new Room({
            id: 5, name: "penkta patalpa", adress: "gatves g. 29", peopleLimit: 10, pricePerPerson: 16, description: "tai yra penkta patalpa",
            pictureURL: "https://api.army.mil/e2/c/images/2021/03/25/55fa1362/max1200.jpg",
            isAccesable: true, isAccesableToDisabled: true, isAdultOnly: false
        }, this.rootStore);
        let room6 = new Room({
            id: 6, name: "šešta patalpa", adress: "gatves g. 299", peopleLimit: 200, pricePerPerson: 8, description: "tai yra šešta patalpa",
            pictureURL: "https://cugoldeneagles.com/images/2019/7/11/CU_Facilities_Digital_6.jpg",
            isAccesable: true, isAccesableToDisabled: true, isAdultOnly: true
        }, this.rootStore);

        this.rooms.push(room);
        this.rooms.push(room2);
        this.rooms.push(room3);
        this.rooms.push(room4);
        this.rooms.push(room5);
        this.rooms.push(room6);

        this.rooms.sort((a, b) => (a.reviewStore.score > b.reviewStore.score) ? -1 : 1)

        this.endLoading();
    }

    @action
    public selectRoom(room: Room) {
        this.selectedRoom = room;
    }
}