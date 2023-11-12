import { observable } from "mobx";
import { BaseItem } from "./BaseItem";
import { RoomActivity } from "./RoomActivity";
import { ReviewStore } from "../stores/ReviewStore";
import { RootStore } from "../stores/RootStore";

export interface IRoom {
    id: number;
    name: string;
    adress: string;
    peopleLimit: number;
    pricePerPerson: number;
    description: string;
    pictureURL: string;
    isAccesable: boolean;
    isAccesableToDisabled: boolean;
    isAdultOnly: boolean;
}

export class Room extends BaseItem implements IRoom {
    @observable public id: number;
    @observable public name: string;
    @observable public adress: string;
    @observable public peopleLimit: number;
    @observable public pricePerPerson: number;
    @observable public description: string;
    @observable public pictureURL: string;
    @observable public isAccesable: boolean;
    @observable public isAccesableToDisabled: boolean;
    @observable public isAdultOnly: boolean;
    @observable public roomActivities: RoomActivity[] = [];

    private rootStore: RootStore;
    @observable public reviewStore: ReviewStore;

    public constructor(item: IRoom, rootStore: RootStore) {
        super();
        this.id = item.id;
        this.name = item.name;
        this.adress = item.adress;
        this.peopleLimit = item.peopleLimit;
        this.pricePerPerson = item.pricePerPerson;
        this.description = item.description;
        this.pictureURL = item.pictureURL;
        this.isAccesable = item.isAccesable;
        this.isAccesableToDisabled = item.isAccesableToDisabled;
        this.isAdultOnly = item.isAdultOnly;

        this.rootStore = rootStore;
        this.reviewStore = new ReviewStore(this.rootStore);
    }
}