import { observable } from "mobx";
import { BaseItem } from "../models/BaseItem";
import User from "../models/User";
import { RootStore } from "./RootStore";

export class UserStore extends BaseItem {

    public rootStore: RootStore;

    @observable public users: User[] = [];

    public constructor(rootStore: RootStore) {
        super();

        //makeObservable(this);

        this.rootStore = rootStore;
    }
}